Token machine banao. Tokens `1`, `2`, `3`, ... hain aur **koi number do baar use nahi hota**. Ek samay mein zyada se zyada `limit` log wait kar sakte hain. Counter sabse chhota waiting token bulata hai, aur koi beech mein jaa bhi sakta hai.

**Class `TokenMachine` likho**, jisme:

- `TokenMachine(int limit)`.
- `int take()`: naya token line mein aata hai; uska number return, ya `-1` agar `limit` log wait kar rahe hain (tab koi number kharch nahi hota).
- `int callNext()`: sabse chhota waiting token hata kar return karta hai, ya `-1` agar koi nahi.
- `bool cancel(int token)`: wo aadmi chala jaata hai; `false` agar token waiting nahi.
- `int waiting() const` aur `bool isWaiting(int token) const`.

Class ke aas paas ka program likha hua hai.
