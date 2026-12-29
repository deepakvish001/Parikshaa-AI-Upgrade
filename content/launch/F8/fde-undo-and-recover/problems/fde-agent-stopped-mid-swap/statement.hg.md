Ek customer apna sofa swap karti hai. Agent naya sofa hold karta hai, van book karta hai, paise leta hai, slip print karta hai. Iske beech mein machine ruk jaati hai. Jab wo wapas chalti hai, kisi ko nahi pata agent kahan tak pahuncha tha. Joseph job ko shuru se chala deta hai, aur customer do baar paise deti hai.

Par agent ek **journal** rakhta hai. Har call se pehle aur baad wo ek line likhta hai. **`recover(desk, journal, plan)` likho**, jo restart ke baad chalta hai aur job ko saaf ant tak le jaata hai.

`plan` steps ki list hai, kram se: `{"step": "hold", "undo": True}`. `"undo": False` wala step kabhi wapas nahi liya ja sakta. Steps ek ke baad ek chalte hain, do ek saath kabhi nahi.

`journal.lines()` ab tak ki lines lautata hai, `journal.add(step, at)` ek aur likhta hai. `at` inme se ek hai:

- `"start"`: step abhi call hone wala hai. `"done"`: wo khada hai.
- `"undo"`: iska undo abhi call hone wala hai. `"undone"`: wo khada nahi hai.

Agar kisi step ki aakhri line `"start"` ya `"undo"` hai, to step **open** hai: call pahunchi bhi ho sakti hai aur nahi bhi. Open step zyada se zyada ek hota hai.

1. Open step ke liye `desk.stands(step)` ek baar poocho. Jo pata chale wo likho: `True` ho to `"done"`, warna `"undone"`. Kisi aur step ke baare mein mat poocho: har sawaal ek phone call hai.
2. Agar saare steps khade hain, to job poori hai. Agar `"undo": False` wala koi step khada hai, to **forward** jao: jo steps khade nahi hain un sab ke liye plan ke kram mein `desk.do(step)` call karo. Warna **back** jao: jo steps khade hain un sab ke liye `desk.undo(step)` call karo, aakhri wala pehle.
3. In sab calls ke aas paas journal likho, jaisa upar bataya hai.

`"forward"` ya `"back"` return karo; poori ho chuki job `"forward"` hai. Machine **tumhare function ke beech mein** bhi ruk sakti hai, kisi `do` ya `undo` ke theek pehle ya theek baad. Tab program usi journal ke saath `recover` ko phir se call karta hai.
