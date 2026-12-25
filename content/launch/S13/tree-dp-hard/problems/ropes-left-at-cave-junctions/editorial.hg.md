## Samasya

**Har start ke liye wo best plan nikalo jo R rassiyon se dekha jaa sake.**

```text
Input       Output
5 0         11 16 10 14 16
3 5 2 4 6
1 1 3 3
```

Bina rassi ke sirf ek path chala jaa sakta hai. Chamber 1 se best 3 + 2 + 6 = 11 hai.

## Samasya samjho

- Passages ka kram apni marzi ka hai, aur aakhri kaun hai isse fark padta hai.
- Rassi tabhi tak bandhi hai jab tak crew kisi pehle wale passage ke paar hai.

> **Note:** g(v, r) ko v ki apni side ki best worth maano, jab crew r khaali rassiyon ke saath aati hai.

## Hal tak pahuncho

### Example 1: rassi kisko mile

Branch A ek rassi ke saath 20 ki hai aur bina rassi 18 ki. Branch B 12 aur 5 ki hai. Kul ek rassi ho, to A aakhri hone par 20 + 5 = 25, par B aakhri hone par 12 + 18 = 30.

**Kyun ye example?** Rassi zyada worth wali branch ke liye bachana sahi nahi hota.

### Brute force

2^n plans hain. n rope levels wali DP bhi, har start ke liye dobara karne par, 50000 chambers me bahut slow hai.

### Optimal

g(v, r) hai `a_v`, plus saari branches c ka g(c, r - 1), plus sabse bada g(c, r) - g(c, r - 1). Jis hisse ko r rassiyan chahiye usme do branches ko r - 1 chahiye, to usme kam se kam 2^(r+1) - 1 chambers hain. Isliye 15 levels kaafi hain. Har start ke liye har level do baar solve karo: upar jaate hue apni side, phir neeche aate hue parent ki side. Har side ko apna fayda chhodna hai, isliye best aur second best dono rakho.

## Code likho

Input padho, `bestPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropes-left-at-cave-junctions-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: DP ko R = n tak chalana, ya rassiyan sabse zyada worth wali branch ko dena.

**Jab zaroorat sirf do branches ki barabari par badhe, to wo log n se zyada nahi hoti.**
