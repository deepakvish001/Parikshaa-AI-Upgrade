`n` notes ek tree banate hain: har note `i > 1`, note `p[i] < i` ke neeche hai, aur note `i` par serial number `s[i]` likha hai. **Chain** `(v, m)` matlab note `v` aur uske theek upar ke `m - 1` notes: `v`, `p[v]`, `p[p[v]]`, aur aage, kul `m` notes.

**`q` sawaalon me se har ek ke liye sabse chhota serial number `1, 2, 3, ...` batao jo chain me pakka nahi hai.** Serial tab **pakka** hai jab chain ke kam se kam `t` notes par wo likha ho; `t` saare sawaalon ke liye ek hi hai.

Sawaal locked hain, to ek ke baad ek hal karo. `last` pichhla jawab hai, pehle sawaal se pehle `0`. Do numbers `x y` milte hain, aur asli sawaal hai `v = x XOR last`, `m = y XOR last`.

Function `missingSerial(n, t, s, p, q, x, y)` likho (Python aur C me: `missing_serial`) jo jawab kram se lautaye.
