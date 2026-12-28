Ek water board `n` tanks ka level `d` readings se predict karta hai. Weights `w` ko ye cost chhoti karni hai:

$$P(w) = \frac{1}{2}\|y - Xw\|^2 + \text{lam} \sum_j |w_j|$$

Ek training run ne apne weights `K` baar save kiye. Sabse achhi cost kisi ko nahi pata, par hum pakka batana chahte hain ki har saved row usse zyada se zyada kitni door hai. Ye baat madad karti hai: `n` numbers ki row `z` ko **allowed** kaho jab `X` ke har column $x_j$ ke liye

$$|x_j \cdot z| \le \text{lam}$$

Har allowed `z` aur har `w` ke liye,

$$D(z) = y \cdot z - \frac{1}{2}\|z\|^2 \le P(w)$$

Yaani har allowed `z` sabse achhi cost ke neeche ek farsh deta hai. Achha `z` achhe weights ke miss ke paas hota hai. Saved row `k` ke liye $r = y - Xw$ uska miss hai, aur sirf uske multiples $z = s \cdot r$ dekho, jahan `s` koi bhi real number hai, negative bhi. Inmein jo allowed hain, unmein se sabse bada $D(z)$ lo. Yahi row `k` ka farsh hai.

Ek baar mila farsh hamesha sach rehta hai. Isliye log row `k` ke liye ye dikhata hai:

1. row `k` ki cost $P(w)$,
2. rows `0` se `k` tak ka sabse achha farsh,
3. pehla number minus doosra: sabse achhi cost zyada se zyada itni door hai.

**`gap_log(X, y, lam, W)` likho.** `X` ki shape `(n, d)` hai, `y` ki `(n,)`, `W` ki `(K, d)`, jiski har row mein weights ki ek saved row hai, aur `lam` 0 se bada hai. Shape `(K, 3)` ka float array return karo. Agar $r$ poora 0 hai, to ek hi multiple hai, $z = 0$, aur farsh 0 hai. Sabse achha `s` haath se nikalo aur code karo. Inputs ko mat badalna.
