## Samasya

**Ring ki kisi dukaan ke negative na rehne tak ke moves gino.**

```text
Input    Output
3        3
-2 2 1
```

Teeno moves ek ke baad ek majboori se hote hain, aur end me balances 0, 1, 0 me koi negative nahi.

## Samasya samjho

- Kul jod `S` kabhi nahi badalta.
- Ek move ek dukaan ka sign badalta hai aur do padosiyon me judta hai.
- Chunne ka koi bhi order ho, ginti same rehti hai.

> **Note:** Prefix sums is ajeeb niyam ko saadhi sorting bana dete hain.

## Hal tak pahuncho

### Example 1: do ameer dukaanon ke beech ek udhaar

4, -3, 4, 0 lo. Kul jod 5 hai aur prefix sums 4, 1, 5, 5 hain. Galat order me sirf 4 ke baad 1 wali jodi hai, to ek hi move: balances 1, 3, 1, 0 ho jate hain.

**Kyun ye example?** Isse dikhta hai ki ek negative balance prefix sums ki ek ulti padosi jodi hai.

### Brute force

Moves chalao. Har move tez hai, par unki ginti `10^20` se upar ja sakti hai.

### Optimal

`P[i]` prefix sum hai, aur aage `P[i+n] = P[i] + S` se hamesha chalta hai. Negative dukaan par move har period me `P[i-1]` aur `P[i]` ko swap karta hai, to har period se theek ek inversion hat-ta hai. `S > 0` ho to inversions finite hain; `S <= 0` ho aur kuch negative ho to kabhi khatam nahi. Ek period ki positions `i, j` me `P[i] > P[j]` ho to copies `ceil((P[i]-P[j])/S)` inversions deti hain, aur `j < i` ho to ek kam. `P = q*S + r` likho: ceil, `q` ka gap hai, plus 1 agar badi value ka `r` bhi bada ho. Sort karke gaps jodo, aur dono tarah ki jodiyan Fenwick tree se gino.

## Code likho

Input padho, `countMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-of-shop-loans-settling-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `floor((P[j]-P[i])/S)` ki absolute value lagana, ya ginti 64-bit me rakhna.

**Jab operation kisi chhupi sequence me padosi swap karta hai, to operations ki ginti uske inversions hain.**
