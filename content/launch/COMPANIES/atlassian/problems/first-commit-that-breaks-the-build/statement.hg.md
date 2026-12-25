Ek app me `n` modules hain, number `1` se `n`, aur shuru me koi module kisi doosre par depend nahi karta. Phir `m` commits ek-ek karke merge hote hain. Commit `i` ek link jodta hai: module `u` ko module `v` chahiye. Link ka ek type `t` hai:

- `t = 1`: **compile** link. `u` ko build karne se pehle `v` poora build hona chahiye.
- `t = 0`: **run-time** link. `u`, `v` ko sirf app chalte waqt call karta hai.

Jo modules loop me ek doosre par depend karte hain, seedhe ya doosre modules ke zariye, wo theek hain jab tak loop me sirf run-time links hon: unhe saath ship kiya jata hai. Build tab **toot-ta** hai jab koi compile link kisi loop par aa jaye, yaani uske `v` ko kisi bhi type ke links se wapas uska `u` chahiye. Module ka khud par compile link bhi loop hai.

**Us pehle commit ka number batao jiske baad build toota hua hai, ya `0` agar kabhi nahi toot-ta.**

Function `firstBreak(n, m, u, v, t)` likho (Python aur C me: `first_break`).
