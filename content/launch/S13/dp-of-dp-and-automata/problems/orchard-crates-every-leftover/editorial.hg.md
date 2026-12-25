## Samasya

**n baskets ki wo lines gino jinse 0 se m − 1 tak har leftover ban sakta hai.**

```text
Input   Output
4 3 2   4
1 2 7
```

Crate me 4 phal aate hain aur line me 2 baskets hain. Sirf 1, 2 aur 2, 7 ki jodiyan saare leftovers deti hain. Har jodi do kram me aati hai, to 4.

## Samasya samjho

- Size ka sirf modulo `m` matter karta hai, par barabar remainder wale types phir bhi alag types hain.
- Khaali chunaav allowed hai, isliye leftover 0 hamesha mumkin hai.
- `n` 10^18 tak jaata hai.

> **Note:** Kuch baskets ke baad state mumkin leftovers ka set hai. Wo {0} se shuru hota hai aur koi member kabhi nahi khota.

## Hal tak pahuncho

### Example 1: do types, 3 wale crates

m = 3 aur sizes 1 aur 3 lo. Set {0} size 3 par ruka rehta hai aur size 1 par {0, 1} banta hai. Ye bhi size 3 par rukta hai aur size 1 par poora set ban jaata hai. To line tab flexible hai jab usme size 1 ki kam se kam do baskets hon: n = 3 ke liye 3 + 1 = 4 lines.

**Kyun ye example?** Line do alag sets par same weight 1 ke saath rukti hai, isliye ye root do baar ginta hai.

### Brute force

Saari k^n lines try karna namumkin hai. Hazaaron sets par ek ek basket jodna bhi 10^18 rounds leta hai.

### Optimal

Set S size w par tab hi waisa rehta hai jab w se khiska hua S wahi S ho. Aise moves remainders ka ek subgroup banate hain, m ke har divisor h ka ek, aur usme jitne types hain wahi rukne ka weight hai. Ek line me is subgroup wale sets ke sizes alag hote hain, sab h ke multiples, isliye wo zyada se zyada m/h hain. To jawab us recurrence ko maante hain jiska polynomial (x − weight)^(m/h) ka product hai, order σ(m) ≤ 42. Utne pehle terms sets wale DP se nikaalo, phir x^n ko polynomial ke modulo lo.

## Code likho

Input padho, `flexibleRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orchard-crates-every-leftover-run]]

Time complexity O(σ(m) · S · m + σ(m)² · log n), S is the number of reachable sets (under 6000), σ(m) the sum of the divisors of m hai aur extra space O(S · m) hai.

Aam galti: har weight ko simple root maan lena. Pehle kuch terms tab bhi sahi lagte hain, aur lambi lines galat ho jaati hain.

**Agar states sirf aage badhte hain, to recurrence akele loops tay karte hain.**
