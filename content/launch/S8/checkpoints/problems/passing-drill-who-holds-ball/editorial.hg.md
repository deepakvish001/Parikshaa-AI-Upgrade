## Samasya

**k passes ke baad holder batao aur kitne alag players ke paas ball rahi.**

```text
Input     Output
4 1 9     4 4
2 3 4 2
```

Ball 1, 2, 3, 4 jaakar 2 par lautti hai. To players 2, 3 aur 4 lambai 3 ke chakkar me repeat hote hain. Nauwa pass ball player 4 ke paas chhodta hai, aur chaar players ke paas ball rahi.

## Samasya samjho

- `to[i]` tay hai: `i` se pass hamesha usi player ko jaata hai.
- `k` 0 bhi ho sakta hai aur `n` se bahut bada bhi.
- Ball kitni bhi baar lautein, player ek hi baar gina jaata hai.

> **Note:** Ho sakta hai shuru wale player ke paas ball dobara kabhi na aaye, kyunki chakkar baad me shuru ho sakta hai.

## Hal tak pahuncho

### Example 1: chhota lead-in aur ek chakkar

`to = [2, 3, 2]` lo aur 1 se shuru karo. Holders 1, 2, 3, 2, 3 aur aage. Chakkar 2, 3 hai aur position 1 se shuru hota hai. `k = 6` ke liye position 1 + (6 - 1) mod 2 = 2, to ball player 3 ke paas. Teen players ke paas rahi.

**Kyun ye example?** Player 1 chakkar ke bahar hai, to `k` ko holders ki ginti se modulo karne par galat player milta hai.

### Brute force

`k` 10^18 ho to ek-ek pass kabhi khatam nahi hota. Doubling table (1, 2, 4, 8 passes) khatam hoti hai, par lagbhag 60 baar `n` entries dobara banati hai.

### Optimal

Passes follow karo aur har naye holder ko uske pass number ke saath rakho. Naye holders zyada se zyada `n` hain, to `n + 1` steps me repeat aa jaata hai. `k` stored ginti se chhota ho to jawab seedha padho, aur `k + 1` players ke paas ball rahi. Warna repeat wala player batata hai ki chakkar kahan se shuru hai. `k` se wo start ghatao, chakkar ki lambai se remainder lo, aur start wapas jodo.

## Code likho

Input padho, `afterPasses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:passing-drill-who-holds-ball-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `k` ko holders ki ginti se modulo karna, jisse chakkar se pehle ke passes bhool jaate hain.

**Jab har step ka ek tay agla ho, to rasta ek cycle me khatam hota hai.**
