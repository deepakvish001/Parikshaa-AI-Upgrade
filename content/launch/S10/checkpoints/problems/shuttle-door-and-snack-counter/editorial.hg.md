## Samasya

**Wo k-va minute batao jab bus gate par ho aur counter khula ho.**

```text
Input       Output
4 2 6 3 6   20
```

a = 4, u = 2, b = 6, v = 3 par ek round 12 minute ka hai. Usme lucky minutes 0, 1 aur 8 hain, isliye 6-va 12 + 8 = 20 hai.

## Samasya samjho

- Bus tab hai jab `t mod a < u`, aur counter tab khula hai jab `t mod b < v`.
- Jawab 10^18 ke paas ho sakta hai, isliye 64 bits chahiye.
- Minute `0` hamesha lucky hai, to kisi round me zero lucky minutes nahi hote.

> **Note:** Cycles 10^6 tak hain, par dono milkar apne lcm ke baad hi repeat hote hain, jo 10^12 ho sakta hai.

## Hal tak pahuncho

### Example 1: har teesre minute khulne wala counter

a = 2, u = 1, b = 3, v = 1 lo. Bus even minutes par hai aur counter minutes 0, 3, 6, 9 par. Round 6 minute ka hai aur usme 1 lucky minute hai. To 3-ra lucky minute 2 poore rounds baad, minute 12 par hai.

**Kyun ye example?** Isse dikhta hai ki poore rounds ek division se skip ho jaate hain.

### Brute force

Ek ek minute dekho aur lucky wale gino. Jawab 10^18 ke paas ho sakta hai, to ye kabhi khatam nahi hota.

### Optimal

Dono cycles L = lcm(a, b) minute baad ek saath shuru hote hain. Ek round me bus b / gcd(a, b) baar aati hai, zyada se zyada 10^6 baar. x se pehle ke open minutes hain x / b poore blocks guna v, plus min(x mod b, v). Isliye har stay ek subtraction se gin jaata hai. Sabko jodo to round ka total milta hai. (k - 1) / total rounds skip karo. Stays par dobara chalo aur bacha hua minute jisme hai wo dhundho.

## Code likho

Input padho, `luckyMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shuttle-door-and-snack-counter-run]]

Time complexity O(b / gcd(a, b) + log a) hai aur extra space O(1) hai.

Aam galti: division me k - 1 ki jagah k lena, aur round ki length 32-bit number me rakhna.

**Do cycles repeat hote hain to ek poora round gino aur jump maaro.**
