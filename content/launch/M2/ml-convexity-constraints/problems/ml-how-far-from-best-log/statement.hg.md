Har saved weight row ke liye uska Lasso cost, ab tak ka best lower bound aur dono ka gap batao.

Weights `w` ka cost hai

$$P(w) = \frac{1}{2}\|y - Xw\|^2 + \text{lam} \sum_j |w_j|$$

`n` numbers ki row `z` **allowed** hai jab `X` ke har column $x_j$ ke liye

$$|x_j \cdot z| \le \text{lam}$$

Har allowed `z` aur har `w` ke liye

$$D(z) = y \cdot z - \frac{1}{2}\|z\|^2 \le P(w)$$

yaani $D(z)$ best cost ke neeche ka floor hai. Saved row `k` ke liye $r = y - Xw$ lo aur sirf multiples $z = s \cdot r$ dekho, `s` koi bhi real number, negative bhi. Allowed wale me sabse bada $D(z)$ row `k` ka floor hai.

Ek baar mila floor sahi rehta hai. Isliye row `k` ke liye batao:

1. row `k` ka cost $P(w)$;
2. rows `0` se `k` tak ka best floor;
3. pehla minus doosra: best cost zyada se zyada itni door hai.

**`gap_log(X, y, lam, W)` likho.** `X` ki shape `(n, d)`, `y` ki `(n,)`, `W` ki `(K, d)` (har row ek saved row), aur `lam` 0 se upar.

**Shape `(K, 3)` ka float array return karo.** $r$ poora 0 ho to eklauta multiple $z = 0$ hai, floor 0. Best `s` haath se nikaalo. Inputs ko mat badalna.
