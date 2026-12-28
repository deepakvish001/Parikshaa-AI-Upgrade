## Samasya

**Saare pairs ka loss nikalo aur us ek layer ke liye uska gradient, jo dono doors ko padhti hai.**

```text
Input   Output
1       0.580026
1 2 1   0.639700
0 2     -2.406677
1 1     -0.883488
1
0
0
1
```

Mess door apne score ko 0.639700 wapas bhejta hai aur front door -1.523188; har ek ko us door ke naap se guna karte hain, aur dono hisse jodte hain.

## Samasya samjho

- Positive pull paas wale outputs ko achha maanta hai, negative pull door wale outputs ko.
- Loss pairs ka mean hai, isliye har hisse mein `1 / n` aata hai.
- Bias bhi shared hai: weights ki tarah use bhi dono hisse chahiye.

> **Note:** Weights jitni baar bhi dobara use hon, yahi niyam chalta hai.

## Hal tak pahuncho

### Example 1: ek number do baar use hua

Maano u = 2w, v = 5w aur L = (u - v)^2, w = 1 par. Difference -3 hai aur L 9 hai. u ke raaste slope 2 guna -3 guna 2 = -12 hai. v ke raaste 2 guna 3 guna 5 = 30 hai. Jod 18 hai. Seedhe dekho to L = 9w^2, aur 1 par uska slope 18 hai.

**Kyun ye example?** Ise backprop ke bina bhi jaancha ja sakta hai, aur koi ek hissa akela sahi nahi hai.

### Brute force

Pairs, outputs aur inputs par loops. 800 pairs, 40 inputs aur 800 outputs par ye 25 million se zyada jagah hain, plain Python mein bahut dheema.

### Optimal

Layer ko dono inputs par chalao. `U` ka gradient hai difference ka do guna, guna pull, bhaag `n`; `V` ka wahi, ulte sign ke saath. Har ek ko uske apne tanh slope se guna karo, uske apne input ke saath matrix product lo, aur jod do.

## Code likho

Input padho, `shared_step` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d * m) hai aur extra space O(n * m) hai.

Aam galti: Doosre output ko fixed number maan lena. Loss tab bhi theek dikhta hai, par gradient aadhi kahani hi hota hai.

**Do baar use hua weight dono jagah se sunta hai, aur gradients jud jaate hain.**
