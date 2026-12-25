## Samasya

**n tak ke un sab numbers ki k-th powers jodo jinka m ke saath koi common divisor nahi.**

```text
Input    Output
10 6 2   75
```

`m = 6` me 2 aur 3 ke multiples hatate hain. Sirf 1, 5 aur 7 bachte hain, aur unke squares ka sum 75 hai.

## Samasya samjho

- Beat tab chup hai jab `m` ka koi prime uske number ko divide kare.
- `m` me prime ka repeat hona kuch nahi badalta, sirf alag primes matter karte hain.
- `n` itna bada hai ki ek ek beat par ja hi nahi sakte.

> **Note:** 10^9 tak ke number me zyada se zyada 9 alag primes hote hain, to unke products 512 se zyada nahi.

## Hal tak pahuncho

### Example 1: do primes aur ek chhota gaana

`n = 12`, `m = 10`, `k = 1` lo. Saare beats ka sum 78 hai. 2 ke multiples 2 guna 21, yaani 42 dete hain. 5 ke multiples 5 guna 3, yaani 15. 10 ke multiples 10. Jawab 78 - 42 - 15 + 10 = 31.

**Kyun ye example?** Beat 10 do baar hatta hai, ek baar 2 ki wajah se aur ek baar 5 ki, isliye use wapas jodna padta hai.

### Brute force

Har beat check karo aur uski power jodo. `n` 10^18 ke paas ho to ye kabhi khatam nahi hoga.

### Optimal

`d` ke multiples `d, 2d, ...` hain, to unka total `d^k` guna `n / d` tak ka power sum hai. `m` ke primes par inclusion-exclusion inhe jodta hai. Power sum `S(x)` degree `k + 1` ka polynomial hai. `S(0)` se `S(k + 1)` ek baar nikaalo. Phir har `S(n / d)` ke liye prefix aur suffix products se ek `O(k)` Lagrange evaluation kaafi hai. Pehle divide karo, modulo baad me.

## Code likho

Input padho, `totalLoudness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:song-loudness-on-unshared-beat-run]]

Time complexity O(√m + k log k + 2^w · k), w ≤ 9 is the number of different primes of m hai aur extra space O(k + 2^w) hai.

Aam galti: `(n % p) / d` likhna. Division modulus ke baad sahi nahi rehta, isliye `n / d` asli `n` se hi nikaalo.

**Power sum bas ek polynomial hai, aur uski kuch values se saari values mil jaati hain.**
