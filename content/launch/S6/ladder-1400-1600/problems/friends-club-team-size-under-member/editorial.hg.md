## Samasya

**Diye member ke neeche kitne members hain, use bhi ginkar.**

```text
Input   Output
10 2    6 3
2 3
```

10 members me member 2 ke paas 2, phir 4 aur 5, phir 8 se 10 hain, yaani 1 + 2 + 3 = 6.

## Samasya samjho

- Number joining order me hain, to beech me koi gap nahi.
- Member `k` ke zyada se zyada do invites hain, `2k` aur `2k + 1`.
- Team me member khud bhi hai, to size kabhi 1 se kam nahi.

> **Note:** `n` 10^15 tak ho sakta hai, to har member ke liye kuch store nahi kar sakte.

## Hal tak pahuncho

### Example 1: 12 members ka club

12 members aur member 3 lo. Pehla level sirf 3 hai. Agla 6 se 7. Uske baad 12 se 15, par sirf 12 aaya hai. To team 1 + 2 + 1 = 4 hai.

**Kyun ye example?** Aakhri level adha hi bhara hai, aur zyadatar galtiyaan wahin hoti hain.

### Brute force

Member se dono invites follow karke gino. Member 1 ki team me n members hain, to 10^15 steps lag sakte hain.

### Optimal

`k` ke `d` step neeche wale members theek `k * 2^d` se `k * 2^d + 2^d - 1` tak ke number hain. Is block ka `first` aur `last` rakho. Jab tak `first` `n` se bada nahi, `min(last, n) - first + 1` jodo, phir double karke neeche jao: `first = 2 * first` aur `last = 2 * last + 1`. Sirf karib 50 levels hain. C++ aur Java me 64-bit numbers lo.

## Code likho

Input padho, `teamSizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:friends-club-team-size-under-m-run]]

Time complexity O(q · log n) hai aur extra space O(q) hai.

Aam galti: `n` ke aage tak poore levels ginna, ya aakhri level adha hone par use chhod dena.

**Is shape ka subtree har level ka ek block hai.**
