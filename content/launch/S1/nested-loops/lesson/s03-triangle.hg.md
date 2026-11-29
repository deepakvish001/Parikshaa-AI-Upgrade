Andar wale loop ko 1 se shuru hona zaroori nahi. Uski shuruaat **bahar ke variable par nirbhar** ho sakti hai. Ye is chapter ki sabse kaam ki trick hai.

Maan lo 4 players ko har doosre player se ek baar khelna hai. Player 1 aur 3 ka match wahi hai jo 3 aur 1 ka, aur koi khud se nahi khelta. To humein har pair **ek baar** chahiye, chhota number pehle: `i < j`. Andar wala loop `i` ke theek baad se shuru hota hai:

```text
for i = 1 to n:
    for j = i + 1 to n:
        use the pair (i, j)
```

Udaharan 2 aisa har pair chhaapta hai aur phir ginti. n = 4 ke liye ye 6 pairs (1, 2), (1, 3), (1, 4), (2, 3), (2, 4), (3, 4) chhaapta hai aur phir 6.

In pairs ko 4 by 4 grid me banao, `i` row aur `j` column. Ye sirf diagonal ke upar wala hissa bharte hain, ek **triangle**. Naam yahin se aaya hai. Teen aam ranges hain:

| andar wala loop | kaunse pairs deta hai | n = 4 ke liye |
|---|---|---|
| `j = 1` to n | har (i, j), (3, 1) aur (2, 2) bhi | 16 |
| `j = i` to n | i <= j, wahi number dobara aa sakta hai | 10 |
| `j = i + 1` to n | i < j, do alag numbers, har pair ek baar | 6 |

Range sawaal se chuno. "Do alag players" matlab `j = i + 1`. "Do numbers, wahi number do baar le sakte ho" matlab `j = i`. "Kram maayne rakhta hai", jaise pehla aur doosra inaam, matlab `j = 1` aur saath me check ki `j`, `i` ke barabar na ho.
