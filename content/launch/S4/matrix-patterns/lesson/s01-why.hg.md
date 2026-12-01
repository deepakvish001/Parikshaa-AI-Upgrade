Grid, yaani matrix, numbers ki ek table hai jisme n rows aur m columns hote hain. S2 me tumne ek grid spiral me print kiya aur ek square grid ko clockwise ghumaaya. Ab hum aage badhte hain. Interviews ko ye sawaal bahut pasand hain, kyunki ye dhyaan se index ka kaam jaanchte hain:

- Grid ko spiral me chalo, clockwise ya anticlockwise, kisi bhi shape ke liye.
- Ek picture ko 90° kisi bhi taraf, ya 180°, ghumaao, bina doosre grid ke.
- Aise grid me number dhoondho jiski rows aur columns dono sorted hon.
- Jis row aur column me 0 ho, use poora saaf karo, O(1) extra memory me.
- Diagonals par chalo, ya jaancho ki do cells ek diagonal share karti hain ya nahi.

Har kaam ka ek chhota **pattern** hai. Ek baar seekh lo, phir code har baar wahi kuch lines hai:

| kaam | pattern | kharcha |
|---|---|---|
| spiral | 4 boundaries: `top`, `bottom`, `left`, `right` | O(nm) |
| 90° ghumaana | transpose, phir reverse | O(n^2), O(1) extra |
| sorted khoj | top-right kone se shuru | O(n + m) |
| rows aur columns saaf karna | row 0 aur column 0 flags rakhte hain | O(nm), O(1) extra |
| diagonals | `i + j` ya `i - j` same rehta hai | O(nm) |

> **Note:** Yahan zyaadatar bugs off by one hote hain. Chalaane se pehle har loop ko 1 × 1 grid, ek akeli row aur ek akele column par jaancho.
