## Samasya

**`B` visits aise baanto ki wards par `a · r · r` ka jod sabse kam ho.**

```text
Input   Output
3 4     14
3 1 2
3 4 2
```

4 visits me best 2, 1 aur 1 hai. Tab 1, 3 aur 1 patients wait karte hain, total 3 + 9 + 2 = 14.

## Samasya samjho

- Ek visit ek ward ki waiting ginti 1 kam karti hai.
- Pareshani square se badhti hai, isliye lambi line zyada chubhti hai.
- Visits bach sakti hain, aur koi ward 0 se neeche nahi ja sakta.

> **Note:** `B` 10^10 ho sakta hai, to ek ek visit dena bahut slow hai.

## Hal tak pahuncho

### Example 1: ek ward, ek ek step

Weight 2 aur 4 patients wale ward ka cost visits aane par 32, 18, 8, 2, 0 hota hai. Faayde 14, 10, 6, 2 hain. Har faayda pichhle se 4 chhota hai.

**Kyun ye example?** Ghatte hue faayde hi greedy choice ko safe banate hain.

### Brute force

Dynamic programming se visits ka har bantwara try karo. Ye sirf chhote wards par chalta hai.

### Optimal

`r` waiting ho to visit `a(2r − 1)` faayda deti hai. Ek ward ke andar faayde ghatte hain, to jawab saare wards ke `B` sabse bade faayde leta hai. Sabse chhota `g` binary search karo jiske `g` ya zyada wale faayde `B` se zyada na hon. Ek ward me wo visits tab rukti hain jab `m = ceil(g/a) // 2` patients bachte hain, `d` se zyada nahi. Agle chhote level `g − 1` par bachi visits se zyada faayde hain, to har bachi visit theek `g − 1` deti hai. Total `a · m · m` ka jod ghata `(B − used) · (g − 1)` hai. Jab saare patients aa jayein to `g` 1 hota hai aur kuch nahi ghatta.

## Code likho

Input padho, `leastDiscomfort` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-nurse-visits-least-ward-run]]

Time complexity O(n log(a · d)) hai aur extra space O(n) hai.

Aam galti: aakhri faayde par barabar bachi visits bhoolna, ya sabse bhaari ward ko pehle poora bhar dena.

**Convex cost me har jagah agla faayda barabar rakho.**
