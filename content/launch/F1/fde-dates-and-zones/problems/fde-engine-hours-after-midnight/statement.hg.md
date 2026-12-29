Ek company India, Dubai aur Singapore mein crane kiraye par deti hai. Tracker likhte hain ki engine kab chala, hamesha UTC mein. Pune ka site manager kehta hai: "Tumhari report meri night shift galat din par dikhati hai." Uski ghadi UTC se 5 ghante 30 minute aage hai, isliye uska naya din 18:30 UTC par shuru hota hai.

Customer site ke apne din ke hisaab se paise deta hai. Isliye run ke minutes **site ki ghadi** wale dinon mein jaane chahiye, aur jo run site ki aadhi raat ke paar jaata hai, wo apne dinon mein baant diya jaata hai.

**`engine_minutes(offsets, runs, now)` likho.**

- `offsets` har site ke liye batata hai ki uski ghadi UTC se kitne minute aage hai, jaise `{"Pune": 330, "Dubai": 240}`.
- Har run ek dict hai: `site`, `start` aur `end`, `2026-03-01T18:00Z` jaise text mein, UTC mein. Engine abhi chal raha ho to `end` `None` hai: use `now` tak gino.

Dicts ki list return karo jisme `site`, `day` (`YYYY-MM-DD` mein) aur `minutes` hon, yaani us din us site ke saare runs ka jod. Sirf wo din do jinme kam se kam ek minute ho, pehle `site` aur phir `day` ke hisaab se sorted. Do crane ek saath chalein to dono gine jaate hain.
