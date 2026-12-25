## Samasya

**Theek n crates ko kam se kam do rows me lagane ke tareeke gino, jahan rows d se badhti hain aur top row kam se kam m ho.**

```text
Input    Output
30 2 2   3
```

30 crates aur step 2 me, 2, 3 aur 5 rows se poori top row milti hai jo kam se kam 2 hai. Chaar rows se 4.5 aata hai, aur chhe rows ko kam se kam 42 crates chahiye.

## Samasya samjho

- Stack do numbers se tay hota hai: rows `k` aur top row `a`.
- Usme `k·a + d·k(k−1)/2` crates lagte hain.
- Ek row stack nahi hai, isliye `k` 2 se shuru hota hai.

> **Note:** Ek `k` ke liye zyada se zyada ek `a` hai, isliye sirf achhe `k` ginne hain.

## Hal tak pahuncho

### Example 1: nau crates, step ek

`n = 9`, `d = 1`, `m = 1` lo. 2 rows me step 1 crate leta hai aur 8 bachte hain: top row 4, yaani `4, 5`. 3 rows me steps 3 lete hain aur 6 bachte hain: top row 2, yaani `2, 3, 4`. 4 rows me steps 6 lete hain aur 3 bachte hain, jo 4 rows ke liye kam hain. Jawab 2 hai.

**Kyun ye example?** Isme dikhta hai ki k kab chalta hai, kab nahi, aur loop kahan rukna chahiye.

### Brute force

m se har top row try karo aur rows jodte raho jab tak sum n tak na pahunche. n lagbhag 10^12 ho to karib 10^12 tries, bahut slow.

### Optimal

Doosri taraf se dekho. Row counts bahut kam hain, kyunki sirf steps ko `d·k(k−1)/2 ≤ n` chahiye. To `k` lagbhag 1.4 million tak hi hai. `rest = n − d·k(k−1)/2` rakho; `k` se `k+1` rows par `d·k` ghatta hai. Jab tak `rest ≥ k·m` hai, `rest` `k` se divide ho to `k` gino.

## Code likho

Input padho, `countStacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:loading-bay-stepped-crate-stac-run]]

Time complexity O(√(n/d)) hai aur extra space O(1) hai.

Aam galti: `k·k ≤ n` par rukna. `d = 1` ho to rows lagbhag `√(2n)` tak ja sakti hain, jo isse badi hai.

**Jab ek unknown bahut bada ho sakta hai aur doosra nahi, to chhote par loop chalao.**
