Har customer ko wo sabse purana chai glass do jo abhi garam hai.

Minute `g` par bhara glass minute `t` par garam hai agar `t − g ≤ h`. Thanda glass phenk diya jaata hai. `n` events order me hain; minute kabhi kam nahi hote, aur ek minute ke events list order me:

- `G t`: minute `t` par naya glass bharta hai.
- `C t`: minute `t` par customer aata hai aur **sabse purana garam glass** paata hai, ya kuch nahi.

**Har customer ke liye glass bharne ka minute print karo, ya `-1`.**

Jaise `h = 5`, glasses minute 1, 2, 3 par: minute 4 ka customer glass 1 leta hai. Minute 8 par glass 2 thanda (6 minute purana) hai, phenka jaata hai; glass 3 theek 5 minute purana hai, to wo milta hai.

`glassReady(t)` aur `serveCustomer(t)` likho (Python aur C me: `glass_ready`, `serve_customer`); `serveCustomer` glass ka minute ya `-1` lautata hai. Saari calls milakar `O(n)` time me chalein.
