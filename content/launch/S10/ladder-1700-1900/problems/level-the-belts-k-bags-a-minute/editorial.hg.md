## Samasya

**Har minute theek `k` belts par ek bag jodkar sabse kam minutes me sab barabar karo.**

```text
Input     Output
4 2       3
2 3 5 4
```

`2 3 5 4` aur `k = 2` me aakhri count 5 ko 6 naye bags chahiye, to 3 minute. Kisi belt ko 3 se zyada nahi chahiye.

## Samasya samjho

- `M` minute baad total theek `k·M` badhta hai.
- Belt ko ek minute me zyada se zyada ek bag milta hai, to wo `M` se zyada nahi badh sakti.
- Agar har belt ko zyada se zyada `M` bags chahiye aur zarooraton ka jod `k·M` hai, to minutes sajaye ja sakte hain.

> **Note:** `k = n` ho to saari belts saath badhti hain, to farq kabhi nahi badalta.

## Hal tak pahuncho

### Example 1: pehla target fail hota hai

4, 4, 4, 4, 3 aur `k = 3` lo. Sum 19 hai. Target 4 ko 1 bag chahiye, jo 3 ka multiple nahi. Target 5 ko 6 bags chahiye, to 2 minute, aur kisi belt ko 2 se zyada nahi chahiye.

**Kyun ye example?** Isse dikhta hai ki sabse chhota possible count hamesha kaam ka nahi.

### Brute force

Minute-dar-minute belts chunne ke saare tareeke search karo. Sirf bahut chhoti belts chalti hain.

### Optimal

Har belt `T` par khatam ho. Tab `M = (n·T - S) / k`, jahan `S` sum hai. Chahiye `T ≥ max`, `n·T ≡ S (mod k)` aur `T - min ≤ M`. Aakhri wali `T·(n - k) ≥ S - k·min` ban jaati hai, ek lower bound. `g = gcd(n, k)` ho to congruence ka hal tabhi hai jab `g`, `S` ko divide kare, aur tab `T ≡ (S/g) · inverse(n/g) (mod k/g)`. Bound ke upar pehla aisa `T` lo.

## Code likho

Input padho, `minMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:level-the-belts-k-bags-a-minut-run]]

Time complexity O(n + log k) hai aur extra space O(1) hai.

Aam galti: ye bhool jaana ki belt ko ek minute me ek hi bag milta hai, ya `T` ko ek-ek karke badhana.

**Aakhri value fix karo, phir poochho ki kaunsi do cheezein use possible banati hain.**
