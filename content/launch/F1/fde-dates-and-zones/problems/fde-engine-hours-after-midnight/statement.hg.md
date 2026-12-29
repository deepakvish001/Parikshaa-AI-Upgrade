UTC mein likhe runs se har site ke har din ke engine minutes jodo, din **site ki apni ghadi** ke hisaab se.

Ek company kai deshon mein crane kiraye par deti hai, aur customer site ke din ke hisaab se paise dete hain. Tumhari report Pune ki night shift galat din par dikhati hai: uski ghadi UTC se 5 ghante 30 minute aage hai, isliye uska naya din 18:30 UTC par shuru hota hai.

**`engine_minutes(offsets, runs, now)` likho.**

- `offsets`: har site ki ghadi UTC se kitne minute aage hai, jaise `{"Pune": 330, "Dubai": 240}`.
- `runs`: dicts `site`, `start` aur `end`, time `2026-03-01T18:00Z` jaise, UTC mein. Engine abhi chal raha ho to `end` `None` hai: `now` tak gino.

Jo run site ki aadhi raat ke paar jaata hai, wo apne dinon mein baant diya jaata hai. Do crane ek saath chalein to dono gine jaate hain.

**Dicts ki list return karo jisme `site`, `day` (`YYYY-MM-DD` mein) aur `minutes` hon,** yaani us din us site ke saare runs ka jod. Sirf wo din do jinme kam se kam ek minute ho, pehle `site` aur phir `day` ke hisaab se sorted.
