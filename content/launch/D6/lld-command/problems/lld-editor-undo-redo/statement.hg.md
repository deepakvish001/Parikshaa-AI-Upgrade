**`Insert`, `Erase` aur `Editor` classes likho**, taaki har edit undo ho sake aur phir se bhi ho sake.

`Command` interface diya hua hai, jisme `run(page)` aur `undo(page)` hain, aur `Page` class bhi:

- `text()` text return karta hai.
- `insert(at, text)` `text` ko position `at` se pehle rakhta hai (positions 0 se ginte hain) aur wo position return karta hai jahan text gaya. `at` ant se aage ho to wo position ant hai.
- `remove(at, count)` `at` se lekar `count` tak characters nikalta hai aur unhe return karta hai. Ant ke aage kuch nahi hota.

Tum likhoge:

- `Insert(at, text)` aur `Erase(at, count)`: commands. `run` page par edit karta hai, aur `undo` usse pehle wala text wapas laata hai.
- `Editor(page, limit)`:
  - `run(command)` command ko page par chalata hai aur yaad rakhta hai. Jo commands redo ka intezaar kar rahi thi, wo bhula di jaati hain.
  - `undo()` sabse nayi yaad ki hui command ko undo karta hai aur `true` return karta hai, ya `false` jab koi na ho.
  - `redo()` jo command sabse baad mein undo hui, use phir chalata hai aur `true` return karta hai, ya `false` jab koi intezaar mein na ho. Use phir undo kar sakte hain.

Editor undo ke liye sabse nayi `limit` commands yaad rakhta hai; usse purani bhula di jaati hai aur uska edit bana rehta hai. Jis edit se kuch nahi badla, wo bhi ginta hai.

Program ke paas apni ek command hai, `Paint`. Wo kaagaz ka rang badalti hai, jo tumhara editor nahi dekh sakta. Ye sirf uske apne `run` aur `undo` kar sakte hain.
