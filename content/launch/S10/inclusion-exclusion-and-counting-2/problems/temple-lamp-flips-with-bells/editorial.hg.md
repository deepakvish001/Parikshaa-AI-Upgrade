## Samasya

**Wo second batao jab x-vi baar odd ghantiyan bajti hain.**

```text
Input   Output
3 6     14
2 3 4
```

Periods 2, 3 aur 4 hain. Lamp 2, 3, 9, 10, 12 aur 14 par badalta hai, to chhatha badlaav 14 par hai. 4 aur 8 par period 2 aur 4 wali ghantiyan cancel hoti hain.

## Samasya samjho

- Lamp tabhi badalta hai jab us second me odd ghantiyan bajen.
- Barabar ghantiyan jodi me ek doosre ko cancel karti hain.
- Jawab 32-bit range se bahut upar ja sakta hai.

> **Note:** T tak ke badlaav T ke saath sirf badhte hain, isliye x-va badlaav sabse chhota T hai jahan x badlaav ho chuke hon.

## Hal tak pahuncho

### Example 1: period 2 aur 3 ki do ghantiyan

T = 12 tak period 2 wali 6 baar aur period 3 wali 4 baar bajti hai. 6 aur 12 par saath bajti hain. Odd seconds 6 + 4 - 2 · 2 = 6 hain: 2, 3, 4, 8, 9, 10.

**Kyun ye example?** Isse dikhta hai ki saanjhe seconds ek baar nahi, do baar ghatane hain.

### Brute force

Ek ek second chalo. Jawab lagbhag 10^18 ho sakta hai, koi loop wahan nahi pahunchta.

### Optimal

(lcm, weight) ki list rakho. Nayi ghanti khud weight 1 ke saath aati hai, aur har purani entry lcm par -2 guna weight ki nayi entry deti hai. 8 · 10^18 se bada lcm kabhi kaam nahi aata, use chhod do. List me zyada se zyada 2^15 - 1 entries. T tak ki ginti weight · floor(T / lcm) ka sum hai. T par binary search karo. Agar limit par bhi x nahi pahunchta to kabhi nahi pahunchega, aur ye tabhi hota hai jab ghantiyan cancel ho jaayen.

## Code likho

Input padho, `flipSecond` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-lamp-flips-with-bells-run]]

Time complexity O(2^k · log T) hai aur extra space O(2^k) hai.

Aam galti: "kam se kam ek ghanti" wale weights lagana.

**Ginne ki cheez badlo to sirf weights badalte hain.**
