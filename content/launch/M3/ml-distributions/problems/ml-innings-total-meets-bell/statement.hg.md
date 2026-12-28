Ek batter ki purani scorebook batati hai ki ek ball par kitne runs kitni baar aaye: `counts[r]` balls par theek $r$ runs bane, $r = 0, 1, \dots, m$ ke liye. Isliye ek ball par $r$ runs ka chance `counts[r]` bata saare counts ka sum hai. Balls ek doosre par asar nahi daaltin.

Coach `n` balls ke total $S$ ke liye plan bana raha hai. Ek dost kehta hai: "Scorebook chhodo, $S$ ke barabar mean aur barabar variance wali bell curve le lo." Dost zyada se zyada kitna galat ho sakta hai?

- Total zyada se zyada $s$ hone ka asli chance $F(s)$ hai.
- Dost ka jawab ye chance hai ki us bell curve ki value zyada se zyada $s + 0.5$ ho. Aadha run isliye joda hai kyunki totals poore numbers hain: total $s$ ke paas $s - 0.5$ se $s + 0.5$ tak ka hissa hai.

$$\text{gap} = \max_{s = 0, 1, \dots, n \cdot m} \left| F(s) - \Phi\left(\frac{s + 0.5 - M}{D}\right) \right|$$

Yahan $M$ matlab $S$ ka mean, $D$ matlab $S$ ka standard deviation (uske variance ka square root), aur $\Phi(z)$ ye chance hai ki mean 0 aur sd 1 wali bell ki value zyada se zyada $z$ ho.

**`bell_gap(counts, n)` likho.** `counts` poore numbers ka 1-D array hai. $M$, $D$ aur gap return karo. Agar har ball par barabar runs aate hain to $D = 0$ hai: us case mein gap `0.0` return karo. Input ko mat badalna. `n` 2000 tak ho sakta hai, aur tab lagbhag 16000 alag totals ho sakte hain, isliye function tez bhi hona chahiye.

Starter mein ek taiyaar function `bell_cdf(z)` hai, jo array ke har number ka $\Phi$ deta hai.
