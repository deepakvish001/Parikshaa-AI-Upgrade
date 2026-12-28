## Samasya

**Har photo ke error ko uske din ke hisaab se weight do, taaki model ke jawab ka har roop wahi barabar loss de.**

```text
Input                      Output
1                          0.500000000 1.000000000
2 0.000 0.800 0.50 0 2 2   1.625000000
1 2
1.00 3.00
0.00 2.00
0.00 1.00
0.00 0.00
```

Weights 0.5 aur 1 errors 2.5 aur 2 se milte hain, aur 1.25 aur 2 ka mean 1.625 hai.

## Samasya samjho

- `top` ek din ka beta kaatta hai, aur baad ke saare shares par asar padta hai.
- Weight photo ke din ka hai; photos par mean seedha hi rehta hai.
- Sirf andaze aur sahi value ka farq chahiye, `x` kabhi nahi.

> **Note:** Cap na ho to pehle dinon ka ratio hazaaron mein hota hai, aur model saari mehnat lagbhag saaf photos par lagata hai.

## Hal tak pahuncho

### Example 1: haath se ek din

Share 0.8, to ratio 4 hai, aur cap 2. Clean: 2. Noise: 2/4 = 0.5. Velocity: 2 * 0.2 = 0.4. Noise ka andaza 1 se galat ho to saaf photo 0.5 se galat hai; uska squared error 0.25 guna 2 yaani 0.5, wahi loss.

**Kyun ye example?** Aakhri step weight ko niyam se hi jaanchta hai.

### Brute force

Har photo ke liye din dobara guna karo. 100,000 din aur hazaaron photos par ye karodon steps hain.

### Optimal

Betas kaato, ek running product lo aur usmein se har photo ka din uthao. `x` tay ho to noise mein `d` ka error saaf photo ko d / sqrt(SNR) hilata hai, aur velocity mein `d` ka error d * sqrt(1 - share). Inka square lekar niyam mein rakho.

## Code likho

Input padho, `fair_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T + N D) hai aur extra space O(T + N D) hai.

Aam galti: Share ko f(t) / f(0) maan lena. Ye tabhi tak sahi hai jab tak koi beta kata nahi.

**Target badlo to weight bhi badalna padta hai.**
