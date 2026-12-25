## Samasya

**Wo plans gino jinme theek `t` crews apne shor wale cabin me hon.**

```text
Input   Output
3 4 1   11
1 1
2 3
3 4
```

Noisy pairs do groups banate hain, ek akela pair aur ek chain. Unki ginti ko inclusion-exclusion se jodne par 11 aata hai.

## Samasya samjho

- Plan crews ka cabins me injection hai.
- Har cabin zyada se zyada do crews ke liye shor wala hai, isliye graph ka har vertex degree 2 tak hi hai.
- Spare cabins maayne rakhte hain: free crews `m - k` cabins me se chunte hain.

> **Note:** Shor wale cabin me baitha crew graph ki ek edge use karta hai, to sleepless crews ek matching hain.

## Hal tak pahuncho

### Example 1: do crews aur ek common cabin

Crew 1 aur crew 2 dono sirf cabin 1 se pareshan hain, aur m = 2. Chain me 2 pairs hain, to 0, 1, 2 pairs fix karne ke 1, 2, 0 tarike hain. Koi sleepless na ho aise plans 1·2 - 2·1 = 0.

**Kyun ye example?** Common cabin dono crews ko ek saath sleepless hone se rokta hai.

### Brute force

Har injection try karo. Das crews ke baad bahut slow hai.

### Optimal

`r[k]` = `k` disjoint noisy pairs chunne ke tarike. `L` pairs ki chain `C(L-k+1, k)` deti hai, `L` pairs ka ring `L/(L-k)·C(L-k, k)`. Saare polynomials NTT se guna karo, hamesha do sabse chhote pehle. `k` chune pairs ko `(m-k)!/(m-n)!` tarikon se poora kar sakte hain, aur theek `t` ke liye `k` par `C(k,t)·r[k]` guna wo, alternate sign ke saath.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crews-assigned-with-noisy-bert-run]]

Time complexity O(n log² n + m) hai aur extra space O(n + m) hai.

Aam galti: rings bhool jaana, ya spare cabins hone par `(n-k)!` lagana.

**Degree do tak ho to paths aur cycles, aur unki matching counts seedhe formulas hain.**
