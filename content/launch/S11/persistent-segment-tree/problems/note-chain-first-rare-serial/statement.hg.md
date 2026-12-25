State Archive bundle ke har transfer ko ek note par likhta hai. Note `1` sabse pehla hai. Baaki har note `i` kisi pehle ke note `p[i]` ke neeche likha gaya, `p[i] < i`, to notes ek tree banate hain. Note `i` par ek serial number `s[i]` likha hai.

**Chain** `(v, m)` matlab note `v` aur uske theek upar ke `m - 1` notes: `v`, `p[v]`, `p[p[v]]`, aur aage, kul `m` notes.

Koi serial number chain me **pakka** tab hai jab chain ke kam se kam `t` notes par wo likha ho. Number `t` saare sawaalon ke liye ek hi hai.

Tumhe `q` sawaal ek ke baad ek hal karne hain. **Har sawaal ke liye sabse chhota serial number `1, 2, 3, ...` batao jo chain me pakka nahi hai.**

Sawaal locked hain. `last` pichhle sawaal ka jawab hai, aur pehle sawaal se pehle `0`. Sawaal do numbers `x y` ke roop me milta hai, aur asli sawaal hai `v = x XOR last`, `m = y XOR last`.

Function `missingSerial(n, t, s, p, q, x, y)` likho (Python aur C me: `missing_serial`) jo jawab kram se lautaye.
