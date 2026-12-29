Restart ke baad adhoori job ko saaf ant tak le jao: use poora karo, ya sab kuch wapas lo.

Machine tab ruk gayi jab agent ek customer ka sofa swap kar raha tha. Job shuru se chalayi gayi, aur usne do baar paise diye. Par agent ek **journal** rakhta hai: har call se pehle aur baad ek line.

**`recover(desk, journal, plan)` likho.**

- `plan`: steps kram se, har ek `{"step": "hold", "undo": True}`. `"undo": False` wala step kabhi wapas nahi liya ja sakta. Steps ek ke baad ek chale the.
- `journal.lines()` ab tak ki lines lautata hai. `journal.add(step, at)` ek aur likhta hai. `at` inme se ek hai:
  - `"start"`: step abhi call hone wala hai. `"done"`: wo khada hai.
  - `"undo"`: iska undo abhi call hone wala hai. `"undone"`: wo khada nahi hai.

Agar kisi step ki aakhri line `"start"` ya `"undo"` hai, to step **open** hai: call pahunchi bhi ho sakti hai aur nahi bhi. Open step zyada se zyada ek hota hai.

1. Open step ke liye `desk.stands(step)` ek baar poocho. Jo pata chale wo likho: `True` ho to `"done"`, warna `"undone"`. Kisi aur step ke baare mein mat poocho.
2. Agar saare steps khade hain, to job poori hai.
3. Agar `"undo": False` wala koi step khada hai, to **forward** jao: jo steps khade nahi hain un sab ke liye plan ke kram mein `desk.do(step)` call karo.
4. Warna **back** jao: jo steps khade hain un sab ke liye `desk.undo(step)` call karo, aakhri wala pehle.
5. In sab calls ke pehle aur baad journal likho, jaisa upar bataya hai.

Machine **tumhare function ke beech mein** bhi ruk sakti hai, kisi `do` ya `undo` ke theek pehle ya theek baad. Tab `recover` usi journal ke saath phir se call hota hai.

**`"forward"` ya `"back"` return karo.** Poori ho chuki job `"forward"` hai.
