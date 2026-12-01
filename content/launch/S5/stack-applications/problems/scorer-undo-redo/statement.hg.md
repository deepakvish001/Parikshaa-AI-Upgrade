Colony ke cricket nets par Kabir phone app par score rakhta hai. App score ko `runs/wickets` ki tarah dikhata hai, `0/0` se shuru karke. Isme chaar buttons hain:

- `run x`: ek nayi ball jo `x` runs deti hai (`x` 0 se 6 tak; `run 0` dot ball hai, phir bhi ball hai);
- `out`: ek nayi ball jo wicket leti hai;
- `undo`: sabse nayi ball jo abhi gini ja rahi hai use wapas lo. Agar koi ball gini nahi ja rahi, kuch nahi hota;
- `redo`: jo ball sabse haal me wapas li gayi use phir se gino. Agar aisi koi nahi, kuch nahi hota.

Ek niyam redo ko surakshit banata hai: **jab nayi ball daali jaati hai (`run` ya `out`), to har wapas li gayi ball bhula di jaati hai**, to uske theek baad `redo` kuch nahi karta. Undo aur redo dono lagaatar kai baar dabaaye ja sakte hain.

Ye nets ki practice hai, to app 10 wickets par innings nahi rokta; bas ginta rehta hai.

**Har button ke baad score `runs/wickets` ki tarah print karo.**

Teen functions likho: `newAction(a)`, `undo()` aur `redo()` (Python aur C me: `new_action`, `undo`, `redo`). Ball ko ek number `a` ki tarah rakho: runs ke liye `0` se `6` aur wicket ke liye `7`. Har function O(1) time le.
