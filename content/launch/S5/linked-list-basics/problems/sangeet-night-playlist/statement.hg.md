Playlist songs ki ek chain hai, aur unme se ek **current song** hai (shuru me pehla). `q` commands process karo:

- `add x`: song `x` ko **current song ke theek baad** daalo. Current song nahi badalta. Playlist khaali ho to `x` akela song aur current ban jaata hai.
- `del`: current song hatao. Uske baad wala current ban jaata hai; hataya song **aakhri** tha to **pehla** song current.
- `next`: agla song current. Aakhri se wapas pehle par.
- `first`: pehla song current.

Playlist khaali ho to `del`, `next` aur `first` kuch nahi karte.

**Har command ke baad current song print karo (playlist khaali ho to `0`). Ant me pehle song se poori playlist print karo, ya `EMPTY`.**

Ek playlist par chaar functions likho: `addAfter(x)`, `deleteCurrent()`, `moveNext()` aur `goFirst()` (Python aur C me: `add_after`, `delete_current`, `move_next`, `go_first`). **Har ek `O(1)` time le**: `10^5` songs aur `5 · 10^4` tak commands ho sakte hain. Asli nodes bana sakte ho, ya arrays me rakho (array pool), jahan index pointer ka aur `-1`, `nullptr` / `null` ka kaam karta hai.

> **Note:** Ek song number ek se zyada baar aa sakta hai. Phir bhi wo alag nodes hain, aur `del` sirf current wale ko hataata hai.
