**State** wo sab kuch hai jo agla kadam karne ke liye chahiye: process ko rok do, state kaagaz par likh do, aur sirf us kaagaz se aage chal sakte ho.

Checklist ki har badalne wali cheez ek variable ya array ban jaati hai:

| Kya badalta hai | Kaise rakho | Udaharan |
|---|---|---|
| 1 number: time, score, position | ek variable (64-bit agar 2·10^9 paar ho sakta hai) | `minute`, `pos` |
| har insaan ya jagah ki 1 value | ek array | `taken[p]`, `forms[i]` |
| kaun kis kram me intezaar kar raha hai | ek queue | counter par students |
| ek 2D board | C++ me `vector<string>`, Java me `char[][]` | deewar `#`, khaali cell `.` |
| board par position | row aur column, saath me move arrays | `dr`, `dc` |

3 aadatein state ko sahi rakhti hain:

- **Har variable ka ek hi matlab.** Agar `cnt` kabhi cars ginta hai aur kabhi jagah, to kahin na kahin galat hoga.
- **0-based ya 1-based ek baar tay karo.** Statements 1 se ginte hain. Ya to padhte waqt 1 ghatao aur print karte waqt 1 jodo, ya array ko 1 cell bada banao. Dono mila dena classic off-by-one bug hai.
- **Sahi kram me update karo.** Agar grid ka har cell ek hi pal me badalta hai, to nayi values ek doosre grid me banao. Usi grid me likhne se baad wale cells is kadam me pehle hi badli values dekh lete hain.
