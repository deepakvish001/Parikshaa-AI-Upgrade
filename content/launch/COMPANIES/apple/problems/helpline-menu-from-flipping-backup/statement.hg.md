Do saved lists se binary tree wapas banao aur level dar level print karo. Tree me screens `1..n` number wali hain, sab alag. Screen ke baad **left** screen, **right** screen, dono ya koi nahi ho sakti. Pehli screen level `0` par, uske baad wali level `1` par, aur aise hi aage.

- **Save list:** pehle screen likhta hai, phir ek side ke neeche ka sab, phir doosri side ka. **Even** level par pehle left; **odd** level par pehle right.
- **Sideways list:** har screen ke liye pehle left ke neeche ka sab, phir screen, phir right ke neeche ka sab. Ye har level par ek jaisa hai.

**Menu dobara banao aur uski screens level dar level do, level 0 se neeche, har level left se right.**

Function `restoreMenu(saved, side)` likho (Python aur C me: `restore_menu`).
