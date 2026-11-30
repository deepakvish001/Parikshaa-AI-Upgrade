Seedha tareeka likhna aasan hai. Har sawaal `(l, r)` ke liye `l` se `r` tak loop chalao aur jodo.

```
for each query (l, r):
    s = 0
    for i = l to r: s = s + a[i]
    print s
```

1 query me `n` tak jod lagte hain. `q` queries me kul `n` guna `q` tak jod: **O(n·q)**.

Ab contest ke numbers daalo. Maan lo `n` 10^5 hai aur `q` 10^5 hai. Worst case me har query poora array maangti hai. Yaani 10^5 · 10^5 = 10^10 jod. Judge 1 second me lagbhag 10^8 simple steps karta hai. To loop ko lagbhag 100 seconds chahiye, aur time limit 1 ya 2 seconds hai.

| n | q | har query par loop (n·q) | prefix (n + q) |
|---|---|---|---|
| 1000 | 1000 | 10^6 | 2000 |
| 10^5 | 10^5 | 10^10 | 2 · 10^5 |
| 2 · 10^5 | 2 · 10^5 | 4 · 10^10 | 4 · 10^5 |

Dekho loop galti kya karta hai. Query (3, 9) aur query (3, 10) dono din 3 se 9 tak shuru se jodti hain. Wahi kaam baar-baar hota hai. Ilaaj ye hai ki har element ko sirf ek baar jodo, chalta jod rakho, aur use dobara kaam me lo.

Yahi prefix array hai. Ise banane me O(n) lagta hai, ek baar. Phir har query O(1) ki hai. Kul **O(n + q)**, jo upar wale case me lagbhag 2 · 10^5 steps hai, 10^10 nahi.

> **Note:** Code se pehle constraints padho. Agar `n · q` lagbhag 10^8 se upar hai, to har query par loop pass nahi hoga.
