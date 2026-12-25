Ek railway station har board line ko ek `string` mein rakhta hai, jaise `__12051_|Pune__||on_time`. Fields `|` se alag hoti hain, aur `_` padding ke liye hai.

**`trimmed` aur `fields` likho, jo views lautaayen, copy kabhi nahi.**

- `string_view trimmed(string_view s)` `s` ke shuru aur ant ke saare `_` hata deta hai. Andar ki padding rehti hai.
- `vector<string_view> fields(string_view line)` `line` ko har `|` par todta hai aur har hisse ko trim karta hai.

`k` separators wali line mein `k + 1` fields hoti hain, to khaali fields bhi ginti hain. Har view, **khaali wala bhi**, di gayi line ke characters mein hi point kare. Tumhare code ke aas paas ka program ye check karta hai, aisa na ho to `copy` print karke ruk jaata hai. Wo lines zinda rakhta hai aur tumhare views bahut baad mein use karta hai.
