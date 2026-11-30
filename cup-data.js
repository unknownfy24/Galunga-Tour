/*
  GALUNGA CUP DATA
  ----------------
  Edit this file to update the Cup pages. cup.html (home) and
  cup-year.html?year=YYYY (individual year pages) both read from it.

  Fields (all optional except year/edition; leave null if unknown):
    year        – number
    edition     – which Galunga Cup it was (1 = 2014 ... 13 = 2026)
    course      – course name
    location    – city / area
    winner      – winning team name
    runnerUp    – losing team name
    score       – { winner: 24, runnerUp: 13 }
    mvp         – Cup MVP name
    undefeated  – array of player names who went undefeated
    captains    – { winner: "Name", runnerUp: "Name" }
    summary     – a short paragraph recapping the Cup
    highlights  – array of short bullet strings
    photo       – path to a photo, e.g. "photos/cup-2026.jpg"
    photoAlt    – alt text for the photo
    collage     – photo collage at the bottom of the page: [{ src, alt }, ...]
    video       – YouTube link (or a list of them) to embed: "https://..." or [{ url, title }, ...]
    videos      – self-hosted clips: [{ src, poster, caption }, ...] (mp4, H.264)
    gallery     – extra photos: [{ src, alt, caption }, ...]
    players     – player records: { winner: [{ name, w, l, h }, ...], runnerUp: [...] }
                  (w/l/h = matches won / lost / halved at that Cup)
    rosters     – { winner: ["Name", ...], runnerUp: ["Name", ...] }
*/
window.GALUNGA_CUP = [
  {
    year: 2026, edition: 13,
    course: "Pine Dunes Golf Course", location: null,
    winner: "Team Courtney", runnerUp: "Team Buchanan",
    score: { winner: 24, runnerUp: 13 },
    mvp: "Evan Yarbrough",
    captains: null,
    summary: "Team Courtney beat Team Buchanan 24 to 13 to win the 2026 Galunga Cup at Pine Dunes Golf Course. Evan Yarbrough went undefeated alongside four teammates and was named Cup MVP.",
    highlights: [],
    photo: "photos/team-courtney-cup.jpg",
    photoAlt: "Team Courtney celebrating with the Galunga Cup at Pine Dunes Golf Course",
    videos: [
      { src: "media/cup-2026/IMG_1199.mp4", poster: "media/cup-2026/IMG_1199.jpg", caption: "" },
      { src: "media/cup-2026/IMG_1220.mp4", poster: "media/cup-2026/IMG_1220.jpg", caption: "" }
    ],
    gallery: [
      { src: "photos/cup-2026-both-teams.jpg", alt: "Team Courtney and Team Buchanan together with the Galunga Cup at Pine Dunes Golf Course", caption: "Team Courtney and Team Buchanan together after the 2026 Galunga Cup." }
    ],
    collage: [
      { src: "photos/cup-2026/IMG_1160.jpg" },
      { src: "photos/cup-2026/IMG_1163.jpg" },
      { src: "photos/cup-2026/IMG_1164.jpg" },
      { src: "photos/cup-2026/IMG_1167.jpg" },
      { src: "photos/cup-2026/IMG_1351.jpg" },
      { src: "photos/cup-2026/IMG_1356.jpg" },
      { src: "photos/cup-2026/IMG_1360.jpg" },
      { src: "photos/cup-2026/IMG_3207.jpg" },
      { src: "photos/cup-2026/IMG_3209.jpg" },
      { src: "photos/cup-2026/IMG_6911.jpg" },
      { src: "photos/cup-2026/IMG_8078.jpg" },
      { src: "photos/cup-2026/IMG_8080.jpg" },
      { src: "photos/cup-2026/IMG_8083.jpg" },
      { src: "photos/cup-2026/IMG_8091.jpg" },
      { src: "photos/cup-2026/IMG_8097.jpg" }
    ],
    rosters: null,
    players: {
      winner: [
        { name: "Troy Rakestraw", w: 4, l: 0, h: 0 },
        { name: "Scott Neal", w: 4, l: 0, h: 0 },
        { name: "Spencer Haines", w: 3, l: 0, h: 1 },
        { name: "Michael Courtney", w: 3, l: 1, h: 0 },
        { name: "Brett Lachance", w: 3, l: 0, h: 0 },
        { name: "Evan Yarbrough", w: 3, l: 0, h: 0 },
        { name: "Austin Harmon", w: 3, l: 1, h: 0 },
        { name: "Vinh Tran", w: 2, l: 1, h: 1 },
        { name: "Ben Mullikin", w: 2, l: 2, h: 0 },
        { name: "Collin Van", w: 2, l: 2, h: 0 },
        { name: "Eric Anderson", w: 2, l: 2, h: 0 },
        { name: "Eddie Chen", w: 1, l: 2, h: 0 },
        { name: "Jonathan Nance", w: 2, l: 1, h: 0 },
        { name: "Chase Koehler", w: 1, l: 2, h: 0 },
        { name: "Collin Steinmetz", w: 1, l: 3, h: 0 },
        { name: "Ryan Davidson", w: 0, l: 2, h: 1 }
      ],
      runnerUp: [
        { name: "Brett McCoy", w: 2, l: 0, h: 1 },
        { name: "Will McGaffey", w: 3, l: 1, h: 0 },
        { name: "Ryan Addington", w: 2, l: 2, h: 0 },
        { name: "Danny Horrell", w: 2, l: 2, h: 0 },
        { name: "Daniel Dodd", w: 1, l: 3, h: 0 },
        { name: "Brad Langeloh", w: 1, l: 3, h: 0 },
        { name: "Michael Barrett", w: 1, l: 1, h: 1 },
        { name: "Brendan Sommer", w: 1, l: 1, h: 1 },
        { name: "Stephen Oliver", w: 1, l: 2, h: 0 },
        { name: "Taylor Baranowski", w: 1, l: 3, h: 0 },
        { name: "Stefan Age", w: 1, l: 2, h: 0 },
        { name: "Mike Panko", w: 1, l: 3, h: 0 },
        { name: "Taylor Smith", w: 1, l: 3, h: 0 },
        { name: "Bryan Stamp", w: 1, l: 3, h: 0 },
        { name: "Justin Buchanan", w: 0, l: 4, h: 0 },
        { name: "Keith Holley", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2025, edition: 12, course: "Robson Ranch Golf Club", winner: "Team Buchanan", runnerUp: "Team Courtney", score: { winner: 17.5, runnerUp: 14.5 },
    mvp: "Taylor Smith",
    photo: "photos/GalungaCup2025.jpg",
    photoAlt: "Players gathered around the Galunga Cup at Robson Ranch Golf Club after the 2025 Cup",
    video: [
      { url: "https://www.youtube.com/watch?v=YC6g_y-U-sQ", title: "2025 Galunga Cup Hype Video" }
    ],
    collage: [
      { src: "photos/cup-2025/IMG_0446.jpg" },
      { src: "photos/cup-2025/IMG_1172.jpg" }
    ],
    players: {
      winner: [
        { name: "Justin Buchanan", w: 2, l: 1, h: 0 },
        { name: "Daniel Dodd", w: 2, l: 0, h: 1 },
        { name: "Joe Reina", w: 1, l: 2, h: 0 },
        { name: "Will McGaffey", w: 2, l: 1, h: 0 },
        { name: "Ryan Addington", w: 1, l: 2, h: 0 },
        { name: "Taylor Baranowski", w: 2, l: 1, h: 0 },
        { name: "Danny Horrell", w: 1, l: 2, h: 0 },
        { name: "Brad Langeloh", w: 1, l: 2, h: 0 },
        { name: "Hunter Davis", w: 2, l: 0, h: 1 },
        { name: "Jeff Cowley", w: 1, l: 1, h: 0 },
        { name: "Michael Barrett", w: 2, l: 1, h: 0 },
        { name: "Taylor Smith", w: 3, l: 0, h: 0 },
        { name: "Keith Holley", w: 0, l: 1, h: 0 },
        { name: "Bryan Stamp", w: 2, l: 1, h: 0 },
        { name: "Stephen Oliver", w: 1, l: 1, h: 1 },
        { name: "Brendan Sommer", w: 3, l: 0, h: 0 },
        { name: "Brett McCoy", w: 0, l: 2, h: 1 }
      ],
      runnerUp: [
        { name: "Michael Courtney", w: 1, l: 2, h: 0 },
        { name: "Eric Anderson", w: 0, l: 3, h: 0 },
        { name: "Robert Miller", w: 2, l: 0, h: 1 },
        { name: "Ryan Davidson", w: 2, l: 1, h: 0 },
        { name: "Ben Mullikin", w: 1, l: 1, h: 1 },
        { name: "Chase Koehler", w: 0, l: 3, h: 0 },
        { name: "Brett Lachance", w: 3, l: 0, h: 0 },
        { name: "Troy Rakestraw", w: 0, l: 3, h: 0 },
        { name: "Eddie Chen", w: 0, l: 3, h: 0 },
        { name: "Evan Yarbrough", w: 2, l: 1, h: 0 },
        { name: "Austin Harmon", w: 0, l: 3, h: 0 },
        { name: "Collin Steinmetz", w: 3, l: 0, h: 0 },
        { name: "Jonathan Nance", w: 0, l: 2, h: 1 },
        { name: "Collin Van", w: 1, l: 1, h: 1 },
        { name: "Scott Neal", w: 3, l: 0, h: 0 },
        { name: "Spencer Haines", w: 2, l: 1, h: 0 }
      ]
    }
  },
  { year: 2024, edition: 11, course: "Oak Hollow / Texas Rangers Golf Club", winner: "Team Buchanan", runnerUp: "Team Courtney", score: { winner: 18.5, runnerUp: 14.5 },
    mvp: "Taylor Smith",
    photo: "photos/cup-2024/IMG_8962.jpg",
    photoAlt: "Team Buchanan, 2024 Galunga Cup champions at Oak Hollow / Texas Rangers Golf Club",
    gallery: [
      { src: "photos/cup-2024/both-teams.jpg", alt: "Both teams at the 2024 Galunga Cup", caption: "Both teams at Oak Hollow / Texas Rangers Golf Club." }
    ],
    collage: [
      { src: "photos/cup-2024/IMG_3616.jpg" },
      { src: "photos/cup-2024/IMG_3623.jpg" },
      { src: "photos/cup-2024/IMG_8956.jpg" },
      { src: "photos/cup-2024/IMG_9794.jpg" }
    ],
    players: {
      winner: [
        { name: "Daniel Dodd", w: 1, l: 3, h: 0 },
        { name: "Justin Buchanan", w: 2, l: 1, h: 1 },
        { name: "Bryan Stamp", w: 1, l: 2, h: 0 },
        { name: "Joe Reina", w: 3, l: 0, h: 0 },
        { name: "Brett McCoy", w: 2, l: 1, h: 0 },
        { name: "Danny Horrell", w: 2, l: 2, h: 0 },
        { name: "Taylor Smith", w: 3, l: 0, h: 0 },
        { name: "Stephen Oliver", w: 1, l: 2, h: 0 },
        { name: "Mike Panko", w: 1, l: 1, h: 1 },
        { name: "Brad Langeloh", w: 1, l: 2, h: 0 },
        { name: "Gary Aanenson", w: 1, l: 2, h: 1 },
        { name: "Will McGaffey", w: 1, l: 1, h: 1 },
        { name: "Keith Holley", w: 2, l: 1, h: 0 },
        { name: "Taylor Baranowski", w: 1, l: 2, h: 0 },
        { name: "Ryan Addington", w: 2, l: 2, h: 0 }
      ],
      runnerUp: [
        { name: "Eric Anderson", w: 3, l: 0, h: 1 },
        { name: "Michael Courtney", w: 2, l: 2, h: 0 },
        { name: "Troy Rakestraw", w: 2, l: 2, h: 0 },
        { name: "Jonathan Nance", w: 0, l: 2, h: 1 },
        { name: "Jesse Rakestraw", w: 1, l: 2, h: 0 },
        { name: "Eddie Chen", w: 2, l: 1, h: 0 },
        { name: "Dylan Prater", w: 2, l: 1, h: 0 },
        { name: "Spencer Haines", w: 1, l: 2, h: 0 },
        { name: "Ryan Davidson", w: 1, l: 2, h: 0 },
        { name: "Ben Mullikin", w: 3, l: 1, h: 0 },
        { name: "Vinh Tran", w: 0, l: 2, h: 2 },
        { name: "Scott Neal", w: 1, l: 2, h: 0 },
        { name: "Brett Lachance", w: 1, l: 2, h: 0 },
        { name: "Brett Loxterman", w: 2, l: 1, h: 0 },
        { name: "Collin Van", w: 1, l: 2, h: 0 }
      ]
    }
  },
  { year: 2023, edition: 10, course: "Pine Dunes Golf Course", winner: "Team Courtney", runnerUp: "Team Buchanan", score: { winner: 17.5, runnerUp: 15.5 },
    mvp: "Dylan Prater",
    photo: "photos/cup-2023/IMG_1581.jpg",
    photoAlt: "Team Courtney with the Galunga Cup after winning the 2023 Cup at Pine Dunes Golf Course",
    collage: [
      { src: "photos/cup-2023/IMG_1567.jpg" },
      { src: "photos/cup-2023/pd1.jpg" },
      { src: "photos/cup-2023/IMG_4282.gif" },
      { src: "photos/cup-2023/IMG_7297.jpg" },
      { src: "photos/cup-2023/IMG_7363.jpg" },
      { src: "photos/cup-2023/IMG_7395.jpg" },
      { src: "photos/cup-2023/IMG_8818.jpg" },
      { src: "photos/cup-2023/IMG_8848.jpg" },
      { src: "photos/cup-2023/IMG_8849.jpg" }
    ],
    video: [
      { url: "https://www.youtube.com/watch?v=SzHmiYCMe9s", title: "2023 Galunga Cup Captain's Pick Draft" }
    ],
    players: {
      winner: [
        { name: "Eric Anderson", w: 3, l: 1, h: 0 },
        { name: "Michael Courtney", w: 1, l: 2, h: 0 },
        { name: "Spencer Haines", w: 1, l: 3, h: 0 },
        { name: "Brett Lachance", w: 1, l: 2, h: 0 },
        { name: "Ben Mullikin", w: 2, l: 2, h: 0 },
        { name: "Jonathan Nance", w: 1, l: 2, h: 0 },
        { name: "Scott Neal", w: 2, l: 2, h: 0 },
        { name: "Dylan Prater", w: 2, l: 0, h: 1 },
        { name: "Troy Rakestraw", w: 1, l: 3, h: 0 },
        { name: "Vinh Tran", w: 1, l: 2, h: 0 },
        { name: "Collin Van", w: 3, l: 1, h: 0 },
        { name: "Evan Yarbrough", w: 1, l: 1, h: 1 },
        { name: "Brett Loxterman", w: 1, l: 2, h: 0 },
        { name: "Sean Konrad", w: 2, l: 1, h: 0 },
        { name: "Robert Miller", w: 2, l: 1, h: 0 }
      ],
      runnerUp: [
        { name: "Daniel Dodd", w: 1, l: 3, h: 0 },
        { name: "Justin Buchanan", w: 2, l: 2, h: 0 },
        { name: "Gary Aanenson", w: 2, l: 0, h: 1 },
        { name: "Ryan Addington", w: 3, l: 1, h: 0 },
        { name: "Taylor Baranowski", w: 3, l: 1, h: 0 },
        { name: "Danny Horrell", w: 1, l: 2, h: 0 },
        { name: "Brett McCoy", w: 1, l: 2, h: 0 },
        { name: "Will McGaffey", w: 2, l: 1, h: 0 },
        { name: "Mike Panko", w: 3, l: 1, h: 0 },
        { name: "Taylor Smith", w: 2, l: 2, h: 0 },
        { name: "Ryan Davidson", w: 1, l: 2, h: 0 },
        { name: "Keith Holley", w: 1, l: 2, h: 0 },
        { name: "Stephen Oliver", w: 1, l: 2, h: 0 },
        { name: "Joe Reina", w: 1, l: 2, h: 0 },
        { name: "Jaas Sandoval", w: 1, l: 1, h: 1 }
      ]
    }
  },
  { year: 2022, edition: 9, course: "Frisco Lakes Golf Course", winner: "Team Buchanan", runnerUp: "Team Courtney", score: { winner: 17.5, runnerUp: 14.5 },
    mvp: "Brett McCoy",
    photo: "photos/cup-2022/winning-team.jpg",
    photoAlt: "Team Buchanan, 2022 Galunga Cup champions at Frisco Lakes Golf Course",
    gallery: [
      { src: "photos/cup-2022/both-teams.jpg", alt: "Both teams at the 2022 Galunga Cup", caption: "Both teams at Frisco Lakes Golf Course." },
      { src: "photos/GalungaCup2022.jpg", alt: "A team photo at the 2022 Galunga Cup", caption: "" }
    ],
    collage: [
      { src: "photos/cup-2022/frisco-1.jpg" },
      { src: "photos/cup-2022/frisco-2.jpg" }
    ],
    video: [
      { url: "https://www.youtube.com/watch?v=vw2mxSytsyI", title: "2022 Galunga Cup Draft" }
    ],
    players: {
      winner: [
        { name: "Daniel Dodd", w: 2, l: 1, h: 0 },
        { name: "Mike Panko", w: 3, l: 0, h: 0 },
        { name: "Taylor Baranowski", w: 1, l: 1, h: 1 },
        { name: "Brad Langeloh", w: 2, l: 0, h: 1 },
        { name: "Ryan Addington", w: 2, l: 1, h: 0 },
        { name: "Danny Horrell", w: 2, l: 1, h: 0 },
        { name: "Will McGaffey", w: 0, l: 3, h: 0 },
        { name: "Ryan Davidson", w: 1, l: 2, h: 0 },
        { name: "Taylor Smith", w: 1, l: 2, h: 0 },
        { name: "Gary Aanenson", w: 1, l: 2, h: 0 },
        { name: "Patrick Smith", w: 0, l: 1, h: 2 },
        { name: "Brett McCoy", w: 3, l: 0, h: 0 },
        { name: "Bryan Stamp", w: 2, l: 0, h: 1 },
        { name: "Bob Dean", w: 1, l: 1, h: 1 },
        { name: "Keith Holley", w: 1, l: 2, h: 0 },
        { name: "Logan Spears", w: 1, l: 1, h: 1 }
      ],
      runnerUp: [
        { name: "Eric Anderson", w: 1, l: 2, h: 0 },
        { name: "Michael Courtney", w: 2, l: 1, h: 0 },
        { name: "Troy Rakestraw", w: 1, l: 1, h: 1 },
        { name: "Greg Estes", w: 2, l: 1, h: 0 },
        { name: "Brett Lachance", w: 2, l: 0, h: 1 },
        { name: "Jonathan Nance", w: 1, l: 2, h: 0 },
        { name: "Eddie Chen", w: 1, l: 2, h: 0 },
        { name: "Collin Van", w: 1, l: 2, h: 0 },
        { name: "Evan Yarbrough", w: 1, l: 1, h: 1 },
        { name: "Scott Neal", w: 3, l: 0, h: 0 },
        { name: "Vinh Tran", w: 1, l: 1, h: 1 },
        { name: "Dylan Prater", w: 1, l: 1, h: 1 },
        { name: "Stephen Oliver", w: 0, l: 3, h: 0 },
        { name: "Spencer Haines", w: 0, l: 3, h: 0 },
        { name: "Robert Miller", w: 1, l: 0, h: 2 },
        { name: "Benjamin Paredes", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2021, edition: 8, course: "Robson Ranch Golf Club", winner: "Team Courtney", runnerUp: "Team Buchanan", score: { winner: 19.5, runnerUp: 16.5 },
    mvp: "Jonathan Nance",
    photo: "photos/cup-2021/winning-team.jpg",
    photoAlt: "Team Courtney, 2021 Galunga Cup champions at Robson Ranch Golf Club",
    collage: [
      { src: "photos/Galunga2021TeamCourtney.jpg" },
      { src: "photos/cup-2021/robson.jpg" },
      { src: "photos/cup-2021/robson-2.jpg" }
    ],
    players: {
      winner: [
        { name: "Brett Lachance", w: 3, l: 0, h: 0 },
        { name: "Jonathan Nance", w: 3, l: 0, h: 0 },
        { name: "Collin Van", w: 3, l: 0, h: 0 },
        { name: "Jonathan Nance", w: 3, l: 0, h: 0 },
        { name: "Brett McCoy", w: 2, l: 1, h: 0 },
        { name: "Ben Mullikin", w: 2, l: 1, h: 0 },
        { name: "Stephen Oliver", w: 2, l: 1, h: 0 },
        { name: "Taylor Baranowski", w: 1, l: 0, h: 2 },
        { name: "Bryan Stamp", w: 1, l: 1, h: 1 },
        { name: "Michael Courtney", w: 2, l: 1, h: 0 },
        { name: "Dylan Prater", w: 2, l: 1, h: 0 },
        { name: "Daniel Dodd", w: 1, l: 1, h: 1 },
        { name: "Ryan Addington", w: 1, l: 2, h: 0 },
        { name: "Ryan Davidson", w: 1, l: 2, h: 0 },
        { name: "Vinh Tran", w: 1, l: 2, h: 0 },
        { name: "Jared Gingerich", w: 0, l: 2, h: 1 },
        { name: "Evan Yarbrough", w: 0, l: 3, h: 0 },
        { name: "Brad Langeloh", w: 0, l: 3, h: 0 }
      ],
      runnerUp: [
        { name: "Danny Horrell", w: 3, l: 0, h: 0 },
        { name: "Taylor Smith", w: 3, l: 0, h: 0 },
        { name: "Mike Panko", w: 2, l: 0, h: 1 },
        { name: "Greg Estes", w: 2, l: 0, h: 1 },
        { name: "Will McGaffey", w: 2, l: 1, h: 0 },
        { name: "Marc Tardif", w: 1, l: 1, h: 1 },
        { name: "Eddie Chen", w: 1, l: 2, h: 0 },
        { name: "Casey Campbell", w: 1, l: 2, h: 0 },
        { name: "Troy Rakestraw", w: 1, l: 2, h: 0 },
        { name: "Scott Neal", w: 1, l: 1, h: 1 },
        { name: "Justin Buchanan", w: 1, l: 2, h: 0 },
        { name: "Patrick Smith", w: 1, l: 2, h: 0 },
        { name: "Bob Dean", w: 1, l: 2, h: 0 },
        { name: "Keith Holley", w: 1, l: 2, h: 0 },
        { name: "Eric Anderson", w: 0, l: 2, h: 1 },
        { name: "Clayton Stormer", w: 0, l: 3, h: 0 },
        { name: "Brantley Carroll", w: 0, l: 1, h: 0 },
        { name: "Jason Manley", w: 0, l: 3, h: 0 },
        { name: "Gary Aanenson", w: 0, l: 2, h: 0 }
      ]
    }
  },
  { year: 2020, edition: 7, course: "Bridlewood Golf Club", winner: "Team Courtney", runnerUp: "Team Buchanan", score: { winner: 23.5, runnerUp: 8.5 },
    mvp: "Taylor Baranowski",
    videos: [
      { src: "media/cup-2020/IMG_6380.mp4", poster: "media/cup-2020/IMG_6380.jpg", caption: "" },
      { src: "media/cup-2020/IMG_6382.mp4", poster: "media/cup-2020/IMG_6382.jpg", caption: "" }
    ],
    photo: "photos/TeamCourtney2020.jpg",
    photoAlt: "Team Courtney, 2020 Galunga Cup champions",
    gallery: [
      { src: "photos/Cup2020.jpg", alt: "Both teams gathered around the Galunga Cup at Bridlewood Golf Club", caption: "Team Courtney and Team Buchanan with the Galunga Cup at Bridlewood Golf Club." },
      { src: "photos/TeamBuchananCup2020.jpg", alt: "Team Buchanan at the 2020 Galunga Cup", caption: "Team Buchanan, 2020 runner-up." },
      { src: "photos/TaylorCup2020MVP.jpg", alt: "Taylor Baranowski holding the Galunga Cup and the MVP trophy", caption: "Taylor Baranowski, 2020 Cup MVP." }
    ],
    collage: [
      { src: "photos/cup-2020/bridlewood.jpg" }
    ],
    video: [
      { url: "https://www.youtube.com/watch?v=c_XKM_7K0v0", title: "2020 Galunga Cup Hype Video" }
    ],
    players: {
      winner: [
        { name: "Taylor Baranowski", w: 3, l: 0, h: 0 },
        { name: "Brett Lachance", w: 3, l: 0, h: 0 },
        { name: "Brad Langeloh", w: 3, l: 0, h: 0 },
        { name: "Jonathan Nance", w: 3, l: 0, h: 0 },
        { name: "Stephen Oliver", w: 3, l: 0, h: 0 },
        { name: "Michael Courtney", w: 2, l: 0, h: 1 },
        { name: "Jonathan Nance", w: 2, l: 0, h: 1 },
        { name: "Ryan Addington", w: 2, l: 0, h: 1 },
        { name: "Ryan Davidson", w: 2, l: 1, h: 0 },
        { name: "Ben Mullikin", w: 2, l: 1, h: 0 },
        { name: "Collin Van", w: 2, l: 1, h: 0 },
        { name: "Evan Yarbrough", w: 2, l: 1, h: 0 },
        { name: "Daniel Dodd", w: 1, l: 1, h: 1 },
        { name: "Dylan Prater", w: 1, l: 2, h: 0 },
        { name: "Bryan Stamp", w: 1, l: 2, h: 0 },
        { name: "Vinh Tran", w: 1, l: 2, h: 0 }
      ],
      runnerUp: [
        { name: "Bob Dean", w: 2, l: 1, h: 0 },
        { name: "Will McGaffey", w: 2, l: 0, h: 1 },
        { name: "Troy Rakestraw", w: 2, l: 1, h: 0 },
        { name: "Eric Anderson", w: 1, l: 1, h: 1 },
        { name: "Scott Neal", w: 1, l: 2, h: 0 },
        { name: "Gary Aanenson", w: 1, l: 1, h: 1 },
        { name: "Justin Buchanan", w: 1, l: 2, h: 0 },
        { name: "Danny Horrell", w: 1, l: 2, h: 0 },
        { name: "Greg Estes", w: 0, l: 2, h: 1 },
        { name: "Casey Campbell", w: 0, l: 3, h: 0 },
        { name: "Eddie Chen", w: 0, l: 3, h: 0 },
        { name: "Dustin Hoes", w: 0, l: 1, h: 0 },
        { name: "Keith Holley", w: 0, l: 3, h: 0 },
        { name: "Jason Manley", w: 0, l: 3, h: 0 },
        { name: "Patrick Smith", w: 0, l: 3, h: 0 },
        { name: "Clayton Stormer", w: 0, l: 2, h: 0 },
        { name: "Marc Tardif", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2019, edition: 6, course: "Pecan Hollow Golf Course", winner: "Team Courtney", runnerUp: "Team Buchanan", score: { winner: 17, runnerUp: 15 },
    mvp: "Daniel Dodd",
    photo: "photos/cup-2019/winning-team.jpg",
    photoAlt: "Team Courtney, 2019 Galunga Cup champions at Pecan Hollow Golf Course",
    gallery: [
      { src: "photos/GalungaCup2019.jpg", alt: "Both teams gathered for the full group photo at the 2019 Galunga Cup", caption: "Both teams at Pecan Hollow Golf Course." },
      { src: "photos/cup-2019/both-teams.jpg", alt: "Both teams at the 2019 Galunga Cup", caption: "" }
    ],
    collage: [
      { src: "photos/cup-2019/pecan.jpg" }
    ],
    videos: [
      { src: "media/cup-2019/mickey.mp4", poster: "media/cup-2019/mickey.jpg", caption: "" },
      { src: "media/cup-2019/champagne.mp4", poster: "media/cup-2019/champagne.jpg", caption: "Winning team champagne" }
    ],
    video: "https://www.youtube.com/watch?v=WJwF1nTUf8E",
    players: {
      winner: [
        { name: "Benjamin Paredes", w: 3, l: 0, h: 0 },
        { name: "Daniel Dodd", w: 2, l: 0, h: 1 },
        { name: "Vinh Tran", w: 2, l: 0, h: 1 },
        { name: "Ryan Davidson", w: 2, l: 1, h: 0 },
        { name: "Brad Langeloh", w: 2, l: 1, h: 0 },
        { name: "Jonathan Nance", w: 2, l: 1, h: 0 },
        { name: "Paul Ballester", w: 2, l: 1, h: 0 },
        { name: "Ryan Addington", w: 1, l: 2, h: 0 },
        { name: "Stephen Oliver", w: 1, l: 2, h: 0 },
        { name: "Matt Davis", w: 2, l: 1, h: 0 },
        { name: "Michael Courtney", w: 1, l: 2, h: 0 },
        { name: "Ben Mullikin", w: 1, l: 2, h: 0 },
        { name: "Dylan Prater", w: 1, l: 2, h: 0 },
        { name: "Evan Yarbrough", w: 1, l: 2, h: 0 },
        { name: "Taylor Baranowski", w: 0, l: 2, h: 1 },
        { name: "Brett Lachance", w: 0, l: 2, h: 1 }
      ],
      runnerUp: [
        { name: "Greg Estes", w: 3, l: 0, h: 0 },
        { name: "Keith Holley", w: 3, l: 0, h: 0 },
        { name: "Will McGaffey", w: 2, l: 0, h: 1 },
        { name: "Andrew Malis", w: 2, l: 1, h: 0 },
        { name: "Scott Neal", w: 2, l: 1, h: 0 },
        { name: "Eric Anderson", w: 1, l: 1, h: 1 },
        { name: "Troy Rakestraw", w: 1, l: 1, h: 1 },
        { name: "Eddie Chen", w: 1, l: 1, h: 1 },
        { name: "Justin Buchanan", w: 1, l: 2, h: 0 },
        { name: "Casey Campbell", w: 1, l: 2, h: 0 },
        { name: "Bob Dean", w: 1, l: 2, h: 0 },
        { name: "Patrick Smith", w: 1, l: 2, h: 0 },
        { name: "Clayton Stormer", w: 1, l: 2, h: 0 },
        { name: "Marc Tardif", w: 1, l: 2, h: 0 },
        { name: "Ian Cooney", w: 0, l: 3, h: 0 },
        { name: "Travis Stauffer", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2018, edition: 5, course: "Coyote Ridge Golf Club", winner: "Team Buchanan", runnerUp: "Team Courtney", score: { winner: 19, runnerUp: 13 },
    mvp: "Will McGaffey",
    photo: "photos/GalungaCup2018.jpg",
    photoAlt: "Both teams gathered for the full group photo at the 2018 Galunga Cup at Coyote Ridge Golf Club",
    gallery: [
      { src: "photos/cup-2018/team-buchanan.jpg", alt: "Team Buchanan at the 2018 Galunga Cup", caption: "Team Buchanan, 2018 champions." },
      { src: "photos/cup-2018/team-buchanan-2.jpg", alt: "Team Buchanan at the 2018 Galunga Cup", caption: "Team Buchanan, 2018 champions." },
      { src: "photos/cup-2018/team-courtney.jpg", alt: "Team Courtney at the 2018 Galunga Cup", caption: "Team Courtney, 2018 runner-up." }
    ],
    collage: [
      { src: "photos/cup-2018/IMG_5230.jpg" },
      { src: "photos/cup-2018/IMG_5239.jpg" },
      { src: "photos/cup-2018/IMG_5242.jpg" },
      { src: "photos/cup-2018/IMG_5244.jpg" },
      { src: "photos/cup-2018/IMG_5246.jpg" },
      { src: "photos/cup-2018/IMG_5249.jpg" }
    ],
    video: [
      { url: "https://www.youtube.com/watch?v=9nAkIo_4RV0", title: "2018 Galunga Cup Hype Video" },
      { url: "https://www.youtube.com/watch?v=MArcEZ9_0Ug", title: "2018 Galunga Cup Highlights" }
    ],
    players: {
      winner: [
        { name: "Eric Anderson", w: 3, l: 0, h: 0 },
        { name: "Greg Estes", w: 3, l: 0, h: 0 },
        { name: "Danny Horrell", w: 3, l: 0, h: 0 },
        { name: "Will McGaffey", w: 3, l: 0, h: 0 },
        { name: "Eddie Chen", w: 2, l: 0, h: 1 },
        { name: "Jared Armstrong", w: 2, l: 1, h: 0 },
        { name: "Justin Buchanan", w: 1, l: 0, h: 2 },
        { name: "Patrick Smith", w: 1, l: 1, h: 1 },
        { name: "Keith Holley", w: 2, l: 1, h: 0 },
        { name: "Scott Neal", w: 2, l: 1, h: 0 },
        { name: "Troy Rakestraw", w: 2, l: 1, h: 0 },
        { name: "Casey Campbell", w: 1, l: 2, h: 0 },
        { name: "Bob Dean", w: 1, l: 2, h: 0 },
        { name: "Dustin Hoes", w: 1, l: 2, h: 0 },
        { name: "Andrew Malis", w: 0, l: 2, h: 1 },
        { name: "Clayton Stormer", w: 1, l: 2, h: 0 }
      ],
      runnerUp: [
        { name: "Chris Avila", w: 2, l: 0, h: 1 },
        { name: "Paul Ballester", w: 2, l: 1, h: 0 },
        { name: "Robert Miller", w: 2, l: 1, h: 0 },
        { name: "Derek Pilkinton", w: 2, l: 1, h: 0 },
        { name: "Taylor Baranowski", w: 1, l: 1, h: 1 },
        { name: "Brad Langeloh", w: 1, l: 1, h: 1 },
        { name: "Michael Courtney", w: 1, l: 2, h: 0 },
        { name: "Jonathan Nance", w: 1, l: 2, h: 0 },
        { name: "Jake Allen", w: 0, l: 2, h: 1 },
        { name: "Brett Lachance", w: 1, l: 2, h: 0 },
        { name: "Ben Mullikin", w: 0, l: 2, h: 1 },
        { name: "Jonathan Nance", w: 1, l: 2, h: 0 },
        { name: "Vinh Tran", w: 1, l: 2, h: 0 },
        { name: "Daniel Dodd", w: 0, l: 3, h: 0 },
        { name: "Dylan Prater", w: 0, l: 3, h: 0 },
        { name: "Evan Yarbrough", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2017, edition: 4, course: "Heritage Ranch Golf Club", winner: "Team Buchanan", runnerUp: "Team Courtney", score: { winner: 20, runnerUp: 12 },
    mvp: "Greg \"Buzzsaw\" Estes",
    photo: "photos/cup-2017/IMG_4606.jpg",
    photoAlt: "Team Buchanan with the Galunga Cup after winning the 2017 Cup at Heritage Ranch Golf Club",
    gallery: [
      { src: "photos/GalungaCup2017.jpg", alt: "The 2017 Galunga Cup at Heritage Ranch Golf Club", caption: "The 2017 Galunga Cup at Heritage Ranch Golf Club." }
    ],
    collage: [
      { src: "photos/cup-2017/IMG_4598.jpg" },
      { src: "photos/cup-2017/IMG_4601.jpg" },
      { src: "photos/cup-2017/IMG_4603.jpg" },
      { src: "photos/cup-2017/IMG_4604.jpg" },
      { src: "photos/cup-2017/IMG_4605.jpg" },
      { src: "photos/cup-2017/IMG_4609.jpg" },
      { src: "photos/cup-2017/IMG_4610.jpg" }
    ],
    players: {
      winner: [
        { name: "Bob Dean", w: 3, l: 0, h: 0 },
        { name: "Greg Estes", w: 3, l: 0, h: 0 },
        { name: "Dustin Hoes", w: 3, l: 0, h: 0 },
        { name: "Keith Holley", w: 3, l: 0, h: 0 },
        { name: "Clayton Stormer", w: 3, l: 0, h: 0 },
        { name: "Jared Armstrong", w: 2, l: 1, h: 0 },
        { name: "Casey Campbell", w: 2, l: 1, h: 0 },
        { name: "JD Quinn", w: 2, l: 0, h: 1 },
        { name: "Eric Anderson", w: 2, l: 1, h: 0 },
        { name: "Justin Buchanan", w: 2, l: 1, h: 0 },
        { name: "Judson Stafford", w: 1, l: 2, h: 0 },
        { name: "Eddie Chen", w: 1, l: 2, h: 0 },
        { name: "Andrew Malis", w: 1, l: 2, h: 0 },
        { name: "Will McGaffey", w: 1, l: 2, h: 0 },
        { name: "Scott Neal", w: 0, l: 2, h: 1 },
        { name: "Patrick Smith", w: 1, l: 2, h: 0 }
      ],
      runnerUp: [
        { name: "Jake Allen", w: 2, l: 0, h: 1 },
        { name: "Chris Castloo", w: 2, l: 1, h: 0 },
        { name: "Daniel Dodd", w: 2, l: 1, h: 0 },
        { name: "Brett Lachance", w: 2, l: 1, h: 0 },
        { name: "Michael Courtney", w: 1, l: 2, h: 0 },
        { name: "Lance Leribeus", w: 1, l: 2, h: 0 },
        { name: "Phinias Pfuridzo", w: 1, l: 0, h: 1 },
        { name: "Jonathan Nance", w: 1, l: 2, h: 0 },
        { name: "Paul Ballester", w: 1, l: 2, h: 0 },
        { name: "Brett Loxterman", w: 1, l: 2, h: 0 },
        { name: "Dylan Prater", w: 1, l: 2, h: 0 },
        { name: "Vinh Tran", w: 1, l: 2, h: 0 },
        { name: "Chris Avila", w: 0, l: 3, h: 0 },
        { name: "Jonathan Nance", w: 0, l: 3, h: 0 },
        { name: "Stephen Oliver", w: 0, l: 3, h: 0 },
        { name: "Derek Pilkinton", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2016, edition: 3, course: "Pecan Hollow Golf Course", winner: "Team Courtney", runnerUp: "Team Buchanan", score: { winner: 15, runnerUp: 9 },
    mvp: "Stephen Oliver",
    players: {
      winner: [
        { name: "Lance Leribeus", w: 2, l: 0, h: 1 },
        { name: "Stephen Oliver", w: 2, l: 0, h: 1 },
        { name: "Michael Courtney", w: 2, l: 1, h: 0 },
        { name: "Daniel Dodd", w: 2, l: 1, h: 0 },
        { name: "Brett Lachance", w: 2, l: 0, h: 1 },
        { name: "Jonathan Reeder", w: 2, l: 1, h: 0 },
        { name: "Dylan Prater", w: 1, l: 0, h: 2 },
        { name: "Jason Gonzales", w: 1, l: 1, h: 1 },
        { name: "Robert Miller", w: 1, l: 1, h: 1 },
        { name: "Derek Pilkinton", w: 1, l: 2, h: 0 },
        { name: "Jake Allen", w: 0, l: 1, h: 2 },
        { name: "Chris Avila", w: 0, l: 2, h: 1 }
      ],
      runnerUp: [
        { name: "Andrew Malis", w: 2, l: 0, h: 1 },
        { name: "Judson Stafford", w: 1, l: 0, h: 2 },
        { name: "Justin Buchanan", w: 1, l: 1, h: 1 },
        { name: "Dustin Hoes", w: 1, l: 1, h: 1 },
        { name: "Keith Holley", w: 2, l: 1, h: 0 },
        { name: "Paul Ballester", w: 1, l: 1, h: 1 },
        { name: "Greg Estes", w: 0, l: 1, h: 2 },
        { name: "Scott Neal", w: 0, l: 1, h: 2 },
        { name: "Jared Armstrong", w: 1, l: 2, h: 0 },
        { name: "Bob Dean", w: 1, l: 2, h: 0 },
        { name: "Patrick Smith", w: 0, l: 3, h: 0 },
        { name: "Clayton Stormer", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2015, edition: 2, course: "Pecan Hollow Golf Course", winner: "Team Buchanan", runnerUp: "Team Courtney", score: { winner: 10, runnerUp: 10 },
    mvp: "Keith Holley",
    photo: "photos/GalungaCup2015.jpg",
    photoAlt: "The 2015 Galunga Cup", highlights: ["Tied 10–10 after regulation; Team Buchanan won the Cup in a sudden death playoff."],
    gallery: [
      { src: "photos/cup-2015/team.jpg", alt: "A team photo from the 2015 Galunga Cup", caption: "" }
    ],
    players: {
      winner: [
        { name: "Jared Armstrong", w: 2, l: 1, h: 0 },
        { name: "Justin Buchanan", w: 2, l: 1, h: 0 },
        { name: "Judson Stafford", w: 2, l: 1, h: 0 },
        { name: "Bob Dean", w: 2, l: 1, h: 0 },
        { name: "Casey Campbell", w: 1, l: 1, h: 0 },
        { name: "Keith Holley", w: 1, l: 2, h: 0 },
        { name: "Stephen Oliver", w: 1, l: 1, h: 0 },
        { name: "Andrew Malis", w: 1, l: 2, h: 0 },
        { name: "Luke Prater", w: 1, l: 0, h: 0 },
        { name: "Patrick Smith", w: 1, l: 2, h: 0 },
        { name: "Casey Ragan", w: 0, l: 1, h: 0 },
        { name: "Scott Neal", w: 0, l: 3, h: 0 }
      ],
      runnerUp: [
        { name: "Brett Lachance", w: 3, l: 0, h: 0 },
        { name: "Lance Leribeus", w: 2, l: 1, h: 0 },
        { name: "Derek Pilkinton", w: 2, l: 1, h: 0 },
        { name: "Dylan Prater", w: 2, l: 1, h: 0 },
        { name: "Chris Avila", w: 2, l: 1, h: 0 },
        { name: "Daniel Dodd", w: 2, l: 1, h: 0 },
        { name: "Brian Glidden", w: 1, l: 0, h: 0 },
        { name: "Robert Miller", w: 1, l: 2, h: 0 },
        { name: "Josh Smith", w: 1, l: 1, h: 0 },
        { name: "Michael Courtney", w: 0, l: 3, h: 0 },
        { name: "Paul Ballester", w: 0, l: 3, h: 0 }
      ]
    }
  },
  { year: 2014, edition: 1, course: "Firewheel Lakes/Bridges", winner: "Team Courtney", runnerUp: "Team Buchanan", score: { winner: 7, runnerUp: 5 },
    mvp: "Derek Pilkinton",
    photo: "photos/cup-2014/team.jpg",
    photoAlt: "Team Courtney, 2014 Galunga Cup champions",
    players: {
      winner: [
        { name: "Chris Avila", w: 2, l: 0, h: 0 },
        { name: "Michael Courtney", w: 2, l: 0, h: 0 },
        { name: "Derek Pilkinton", w: 2, l: 0, h: 0 },
        { name: "Robert Miller", w: 1, l: 0, h: 1 },
        { name: "Dylan Prater", w: 1, l: 1, h: 0 },
        { name: "Jonathan Reeder", w: 0, l: 1, h: 1 },
        { name: "Daniel Dodd", w: 0, l: 2, h: 0 },
        { name: "Brett Lachance", w: 0, l: 2, h: 0 }
      ],
      runnerUp: [
        { name: "Scott Neal", w: 2, l: 0, h: 0 },
        { name: "Justin Buchanan", w: 1, l: 1, h: 0 },
        { name: "Casey Campbell", w: 1, l: 0, h: 1 },
        { name: "Dustin Hoes", w: 1, l: 0, h: 1 },
        { name: "Nate Roberts", w: 1, l: 1, h: 0 },
        { name: "Bob Dean", w: 0, l: 2, h: 0 },
        { name: "Patrick Smith", w: 0, l: 2, h: 0 },
        { name: "Judson Stafford", w: 0, l: 2, h: 0 }
      ]
    }
  }
];
