## Samasya

**Poore times aur sirf cut se aage pata times par rounds mein ek normal curve fit karo.**

```text
Input       Output
2           0.797885 0.602810 -0.097411
1 1 0 1     40.659615 8.459604 -7.613169
0+
3 1 40 10
30 44 40+
```

Cut mean par ho to $h = 0.797885$, isliye chhupa time utne deviations upar hai, aur variance $1 - h^2 = 0.363380$ hai.

## Samasya samjho

- Pata times waise ke waise gine jaate hain.
- Chhupa time naye variance mein do cheezein jodta hai: naye mean se doori aur apna spread.

> **Note:** Yahi sums machines ki umar fit karte hain jab kuch machines abhi chal rahi hon.

## Hal tak pahuncho

### Example 1: 10 par do cuts

Mean 10, sigma 3 lo aur do shoppers jinka time 10 se zyada hai. Tail mean se shuru hoti hai, isliye dono 10 + 3 x 0.797885 = 12.393654 par expected hain. Yahi naya mean hai, aur koi doori nahi bachti. Variance 9 x 0.363380 = 3.270423 hai, isliye sigma 1.808431 hai, 0 nahi.

**Kyun ye example?** Chhupe spread ke bina curve ek hi round mein ek point ban jaati.

### Brute force

Har tail ko 2000 pattiyon mein kaatna chalta hai, par 20,000 cuts aur 50 rounds mein 2 billion pattiyan banti hain.

### Optimal

Chhupe time ko $c + \sigma u$ likho. $h = \phi(a)/Q(a)$ ke saath $u$ ka mean $d = h - a$ aur variance $1 - h d$ hai. Mean ke paas `math.erfc` se $Q$ milta hai. Lagbhag 4 deviations ke aage $h$ ke liye fractions ki chain lo: andar se bahar lagbhag 60 steps, sab cuts ke liye ek saath. Isse $d$ seedha milta hai, aur $1 - h d$ ban jaata hai $d(g - d)$. Score mein $\log Q = \log \phi - \log h$ lagta hai.

## Code likho

Input padho, `fit_cut_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds n) hai aur extra space O(n) hai.

Aam galti: $Q$ ko ek chhote number se 0 ke upar rokna. Warning chali jaati hai, par 50 deviations par $h$ 0 ho jaata hai aur chhupa time purane mean par gir jaata hai, apne hi cut se neeche.

**Expected value aur uska shak dono wapas daalo, aur do gayab ho chuke numbers ko kabhi divide mat karo.**
