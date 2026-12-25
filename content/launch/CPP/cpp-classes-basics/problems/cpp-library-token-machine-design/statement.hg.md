Library counter par ek token machine hai. Tokens `1`, `2`, `3`, ... hote hain aur **koi number do baar use nahi hota**. Ek samay mein zyada se zyada `limit` log wait kar sakte hain. Counter hamesha sabse chhota waiting token bulata hai, aur koi beech mein line chhod bhi sakta hai.

**Class `TokenMachine` likho**, jisme:

- `TokenMachine(int limit)`.
- `int take()`: naya token line mein aata hai; uska number return, ya `-1` agar `limit` log wait kar rahe hain (tab koi number kharch nahi hota).
- `int callNext()`: sabse chhota waiting token hata kar return karta hai, ya `-1` agar koi nahi.
- `bool cancel(int token)`: wo aadmi chala jaata hai; `false` agar token waiting nahi.
- `int waiting() const` aur `bool isWaiting(int token) const`.

Class ke aas paas ka program likha hua hai.
