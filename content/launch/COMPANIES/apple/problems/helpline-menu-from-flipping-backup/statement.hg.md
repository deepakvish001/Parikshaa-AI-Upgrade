Ek help-line ka voice menu screens ka binary tree hai, jinke numbers `1..n` sab alag hain. Kisi screen ke baad **left** screen, **right** screen, dono ya koi nahi ho sakti. Pehli screen level `0` par hai, uske baad wali level `1` par, aur aise hi aage.

Menu kho gaya, par ek backup tool ne do lists save ki thi.

- **Save list:** pehle screen likhta hai, phir ek side ke neeche ka sab kuch, phir doosri side ke neeche ka. **Even** level par pehle left jaata hai; **odd** level par pehle right.
- **Sideways list:** har screen ke liye pehle uske left ke neeche ka sab, phir screen, phir right ke neeche ka sab. Ye har level par ek jaisa hai.

**Menu dobara banao aur uski screens level dar level do, level 0 se neeche, har level left se right.**

Function `restoreMenu(saved, side)` likho (Python aur C me: `restore_menu`).
