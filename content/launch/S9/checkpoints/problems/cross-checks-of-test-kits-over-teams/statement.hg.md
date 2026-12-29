**Saari possible teams ke cross-checks jodo aur sum modulo `10^9 + 7` batao.**

- `n` donors hain jinki ids `1` se `n` hain.
- Har **prime number** `p` ke liye ek alag test kit hai, aur donor ko wo kit tab chahiye jab `p` uski id ko divide karta hai. Donor `1` ko koi kit nahi chahiye.
- **Team** theek `k` alag donors ka koi bhi set hai. Team ko wo kit chahiye jo uske kam se kam ek donor ko chahiye.
- Team ko chahiye kits ke har ordered pair `(a, b)` ka ek **cross-check** hota hai. `a` aur `b` same kit bhi ho sakti hai. Yaani jis team ko `c` kits chahiye, uske `c · c` cross-checks hote hain.

Function `totalChecks(n, k)` likho (Python aur C me: `total_checks`).
