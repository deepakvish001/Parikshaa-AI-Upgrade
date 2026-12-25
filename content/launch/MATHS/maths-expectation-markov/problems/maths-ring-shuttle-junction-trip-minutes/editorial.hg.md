## Samasya

**Har junction ke liye patient ke utarne tak ke expected minutes nikalo.**

```text
Input     Output
4 1       2
1
25 25 1
25 25 1
25 25 1
25 25 1
```

Har minute patient 1/2 chance se utarta hai, to average 2 hai.

## Samasya samjho

- Aage jaane, link jump aur utarne, teeno me ek minute lagta hai.
- `h[i]` junction ka number hai, station ka nahi.
- Sirf junctions ki values print hoti hain.

> **Note:** Ye sawari absorbing Markov chain hai: utar jaana wo state hai jise chhodte nahi.

## Hal tak pahuncho

### Example 1: ring par do stations, ek junction

n = 2 lo aur junction 1. Station 1 se 1/2 chance se aage, warna utro. Station 2 se 1/2 chance se wapas, warna utro. x = E[1] rakho. To E[2] = 1 + x/2, aur x = 1 + E[2]/2 = 3/2 + x/4. Isliye x = 2.

**Kyun ye example?** Isme ek unknown, ek ulta chalna aur ek equation saaf dikhti hai.

### Brute force

Saari n station equations ek saath solve karo. Lagbhag n^3 steps, 80000 ke liye namumkin.

### Optimal

Ek minute hamesha jaata hai, phir aage sirf naye station par depend karta hai, to E[i] = 1 + a E[next] + b E[junction h]. k junction values ko x kaho. Ek junction se ring par ulta chalo. Har station ki value agle ki a guna, plus b guna ek unknown, plus 1 hai: bas k + 1 numbers. Junction m par x[m] ki equation milti hai, aur walk sirf x[m] se dobara shuru hoti hai. k equations Gaussian elimination se solve karo. Solution ek hi hai, kyunki utarne ka chance har jagah kam se kam 1 percent hai.

## Code likho

Input padho, `rideMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-ring-shuttle-junction-tr-run]]

Time complexity O(n k + k^3) hai aur extra space O(n + k^2) hai.

Aam galti: har station ko alag unknown banana, ya ring ka n se 1 par band hona bhool jaana.

**Jumps thodi hi jagahon par jaati hon to sirf unhi ko unknown banao.**
