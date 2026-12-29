**Balwinder city `1` se city `n` sabse jaldi kis minute par pahunch sakta hai?** Kabhi nahi pahunch sakta to jawab `-1` hai.

- `n` cities aur `m` one-way highways hain, jin par sirf convoy me chal sakte hain.
- Highway `u → v` par convoy minute `f` par nikalta hai, phir har `p` minute par: `f`, `f + p`, `f + 2p`, aur aise hi. Safar me `t` minute lagte hain.
- Wo minute `0` par shuru karta hai aur kisi bhi city me jitna chahe ruk sakta hai.
- Theek convoy nikalne wale minute par pahunche to bhi usme shamil ho sakta hai.

`earliestArrival(n, highways)` likho (Python aur C me: `earliest_arrival`), jahan har highway `(u, v, t, f, p)` hai.
