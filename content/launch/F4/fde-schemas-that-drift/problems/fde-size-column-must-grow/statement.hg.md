Wo type nikaalo jo database column ko aaj raat ke cells ke liye chahiye, aur jisme aaj ka sab kuch bhi aa sake.

Ek karkhane ne jewellery company ko size `free` bheja aur load ruk gaya: column 2 digits ke whole numbers leta hai. Admin ki shart: **column sirf bada ho sakta hai**.

**`widen(column, values)` likho.** `column` aaj ka type hai. `values` cells hain, text ya `null`; `null` aur khaali text chhod do. **Naya type return karo**, inme se ek:

- `{"kind": "whole", "digits": d}`: zyada se zyada `d` digits ke whole numbers.
- `{"kind": "decimal", "digits": d, "places": p}`: point ke baad zyada se zyada `p` digits aur pehle `d - p`.
- `{"kind": "date"}`: `YYYY-MM-DD` form ka text.
- `{"kind": "text", "length": n}`: zyada se zyada `n` characters ka text.

**Number** matlab digits, shayad aage `-`, shayad point aur uske baad aur digits. `-` digit nahi hai; baaki sab waise gino jaise likhe hain: `12.50` mein 2 pehle aur 2 baad mein. `0417` jaisa cell, jisme point se pehle ek se zyada digits hain aur pehla `0` hai, **code** hai, number nahi.

1. Jis `whole` ya `decimal` column mein sirf numbers hain, wo number column rehta hai. `whole` tabhi, jab pehle `whole` tha aur kisi cell mein point nahi. Point se pehle ki jagah, aur baad ki, dono alag alag utni hain jitni column ke paas abhi hai ya kisi cell ko chahiye, jo zyada ho.
2. Jis `date` column ke saare cells date ki form mein hain, wo waisa hi rehta hai.
3. Baaki har column `text` banta hai, ya rehta hai. Length sabse lambe cell ki, par kam se kam us sabse lambe text ki jo column **aaj** rakh sakta hai: `whole` ke liye `d + 1` (`-`), `decimal` ke liye `d + 2` (`-` aur point), `date` ke liye 10, `text` ke liye `n`.
