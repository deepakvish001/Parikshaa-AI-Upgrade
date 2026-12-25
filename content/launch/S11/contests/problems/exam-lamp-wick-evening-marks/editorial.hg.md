## Samasya

**Har shaam ka mark chuno jisme har badlaav apni range me ho aur wishes se weighted doori sabse kam ho, aur plan print karo.**

```text
Input      Output
4          7
5 1        2 2 5 4
2 3 0 2
9 1 1 3
4 2 -1 1
```

Wishes 5, 2, 9 aur 4 hain. Shaam 3 me mark badhna hi hai, isliye har wish poori nahi ho sakti. Plan sirf weight 1 wali shaamon ki wish chhodta hai.

## Samasya samjho

- `lo_i` aur `hi_i` badlaav ki limit hain, mark ki nahi.
- Pehla mark free hai.
- Sabse kam cost wala koi bhi plan chalega.

> **Note:** Marks wishes ki range se bahar ja sakte hain aur negative bhi ho sakte hain.

## Hal tak pahuncho

### Example 1: teen shaamein

Wishes 0, 6, 6 lo, weight 1, aur har baar zyada se zyada 2 ka badlaav. Plan 2, 4, 6 ki cost 2 + 2 + 0 = 4 hai, aur isse behtar koi plan nahi.

**Kyun ye example?** Pehli shaam thoda deti hai taaki baad wali apni wish ke paas aa sakein.

### Brute force

Har possible mark ki best cost shaam dar shaam rakho. Marks lakhon hain aur shaamein 25000, to ye chal nahi sakta.

### Optimal

`f(x)` maano sabse kam cost jab abhi ki shaam mark `x` par ho. Ye convex hai. Minimum ke left wale turning points ek heap me aur right wale doosre me rakho, har ek weight ke saath. `lo` se `hi` ka badlaav allow karna left heap ko `lo` se aur right heap ko `hi` se khiskata hai, to har side ke liye ek number kaafi hai. Nayi wish dono heaps me daalo. Jab tak left top right top se upar hai, chhota weight aapas me badlo aur gap guna weight answer me jodo. Har shaam ka left top save karo. Peeche chalte hue us mark ko agle mark ki allowed range me clamp karo.

## Code likho

Input padho, `wickPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-lamp-wick-evening-marks-run]]

Time complexity O(n · W · log(n · W)), W is the largest weight hai aur extra space O(n · W) hai.

Aam galti: sirf ek baar exchange karna. Bade weight wali wish kai turning points paar kar sakti hai.

**Convex cost ko uske turning points se rakho, aur choice clamp karke wapas banao.**
