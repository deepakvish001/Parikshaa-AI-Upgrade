`trimmed` aur `fields` likho, jo station board line ke andar ke views lautaate hain, **copy kabhi nahi**. Fields `|` se alag hote hain aur `_` padding hai, jaise `__12051_|Pune__||on_time`.

- `string_view trimmed(string_view s)` `s` ke shuru aur ant ke saare `_` hataata hai. Beech ki padding rahti hai.
- `vector<string_view> fields(string_view line)` `line` ko har `|` par todta hai aur har part trim karta hai.

`k` separators wali line mein `k + 1` fields hote hain, to khaali fields bhi gine jaate hain. Har view, **khaali bhi**, di gayi line ke characters ke andar point kare. Program ye check karta hai, na ho to `copy` print karke ruk jaata hai. Wo lines zinda rakhta hai aur views bahut baad mein use karta hai.
