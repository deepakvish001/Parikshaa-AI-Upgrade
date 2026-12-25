## Samasya

**Wo minutes gino jinme pichhle `w` minutes me kam se kam `k` orders the, aur unke stretches.**

```text
Input         Output
5 5 2         5 1
1 2 4 20 30
```

Jode (1, 2) aur (2, 4) minutes 2 se 5 aur 4 se 6 jalate hain. Baaki jode 4 minute se zyada door hain, wo kuch nahi jalate. Union 2 se 6 hai.

## Samasya samjho

- Minute `m` ki window `m - w + 1` se `m` hai, to `t` wala order minutes `t` se `t + w - 1` tak dikhta hai.
- Andar kitne bhi orders hon, minute ek hi baar gina jaata hai.
- Judi hui ranges ek stretch hoti hain.

> **Note:** Jawab do billion ke paas ja sakta hai.

## Hal tak pahuncho

### Example 1: do groups jo overlap karte hain

`w = 10`, `k = 3` aur orders 0, 3, 5, 6 par lo. Pehle teen minute 5 se 9 tak saath hain. Orders 3, 5, 6 minute 6 se 12 tak saath hain. Union minutes 5 se 12 hai: 8 minute, ek stretch.

**Kyun ye example?** Isse dikhta hai ki dono lengths, 5 aur 7, jodne par minutes 6 se 9 do baar gine jaate.

### Brute force

Har minute par jaakar uski window ke orders gino. Times ek billion tak hain, to ye bilkul nahi chalega.

### Optimal

Minute `m` par kam se kam `k` orders andar tabhi hote hain jab sorted list ke koi `k` lagataar orders saare andar hon. Orders `i - k + 1` se `i` tak `times[i] ≤ m < times[i-k+1] + w` ke liye andar hain, aur start end se chhota na ho to aisa koi minute nahi. `i` badhne par dono sire kabhi left nahi jaate. Isliye pichhli range ka end yaad rakho: uske baad shuru hone wali range naya stretch kholti hai aur poori length jodti hai, warna sirf purane end ke aage wala hissa judta hai.

## Code likho

Input padho, `surgeReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:surge-light-minutes-in-control-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har range poori jod dena, ya sirf touch hone par naya stretch ginna.

**Timeline bahut badi ho to minutes nahi, events se banne wali ranges par kaam karo.**
