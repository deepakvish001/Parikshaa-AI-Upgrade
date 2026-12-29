**Har wo student batao jo khabar shuru kar sakta tha.**

- `n` students hain, number `1` se `n`, aur `m` two-way friendships.
- **Ek student** ne minute `0` par khabar shuru ki. Har agle minute me jiske paas khabar thi, usne apne saare friends ko bata di. To student ko khabar pehli baar us minute me milti hai jo uske aur shuru karne wale ke beech ki sabse kam friendships ki ginti hai.
- `k` students ko yaad hai ki unhone khabar **pehli baar** kab suni: student `s_j` kehta hai minute `d_j`. Sab sach bol rahe hain.

`possibleStarters(n, k, a, b, who, minute)` likho (Python aur C me: `possible_starters`) jo unke numbers badhte order me lautaye. Friendship `i` `a[i]` aur `b[i]` ko jodti hai; student `who[j]` ne pehli baar `minute[j]` par suna.
