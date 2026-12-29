Wo pehla commit dhoondo jiske baad koi compile dependency cycle par aa jaaye. App me `n` modules hain, `1` se `n`, aur shuru me koi kisi par depend nahi. Phir `m` commits ek-ek karke merge hote hain. Commit `i` ek link jodta hai: module `u` ko module `v` chahiye. Link ka type `t`:

- `t = 1`: **compile** link. `u` se pehle `v` poora build hona chahiye.
- `t = 0`: **run-time** link. `u`, `v` ko sirf app chalte waqt call karta hai.

Sirf run-time links ka loop theek hai: wo modules saath ship hote hain. Build tab **toot-ta** hai jab koi compile link loop par aa jaaye, yaani uske `v` ko kisi bhi type ke links se wapas uska `u` chahiye. Module ka khud par compile link bhi loop hai.

**Us pehle commit ka number batao jiske baad build toota hai, ya `0` agar kabhi nahi toot-ta.**

Function `firstBreak(n, m, u, v, t)` likho (Python aur C me: `first_break`).
