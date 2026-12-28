## Samasya

**Har recipe ke achhe runs par power law fit karo aur use ek bade size par padho.**

```text
Input      Output
1          3.010299957e-01 8.000000000e+00 1.000000000e+00
2 3 1000   3.010299957e-01 8.000000000e+00 1.000000000e+00
1 10 100
8 4 2
8 0 2
```

Size 10 guna hone par loss aadha hota hai, isliye exponent 0.30103 hai aur 1000 par loss 1. Beech ka run khone se kuch nahi badla, kyunki teeno line par hi the.

## Samasya samjho

- Errors logarithms ke beech naapi jaati hain, isliye 10 percent ki galti bade aur chhote loss par barabar mehngi hai.
- `0` koi loss nahi hai. Ye us run ka nishaan hai jisse koi jaankari nahi milti.
- Exponent negative ho sakta hai, jab loss size ke saath badhe.

> **Note:** Andaaza utna hi achha hai jitni law. Naape hue sizes se bahut door exponent ki chhoti galti badi ban jaati hai.

## Hal tak pahuncho

### Example 1: chaar runs, ek khoya hua

Sizes 1, 2, 4, 8 aur losses 8, 0, 4, 2. Base 2 mein achhe runs (0, 3), (2, 2) aur (3, 1) hain. Means 5/3 aur 2 hain. Dooriyon ke products ka sum -3 aur squares ka 14/3 hai, isliye slope -9/14 hai. Exponent lagbhag 0.643 hai.

**Kyun ye example?** Khoya hua run $x$ ke mean ko 1.5 se 5/3 kar deta hai, aur zyada programs yahin phisalte hain.

### Brute force

Ek ek recipe lo, log ke jode ikatthe karo aur line ke do equations hal karo. Kul lagbhag 100,000 jode hain, chalega par saade loop mein dheema hai.

### Optimal

Log lene par law $\log y = \log a - b \log N$ ban jaati hai, ek seedhi line. Ek table banao jisme achhe run ka 1 aur crash ka 0 ho. Uske weight wale sums har row ko apni ginti, $x$ ka mean aur $\log y$ ka mean dete hain. Phir slope ek sum bhaag doosra sum hai, saari rows ke liye ek saath. Factor $x = 0$ par line ki unchai ka exponential hai.

## Code likho

Input padho, `reach_the_big_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n) hai aur extra space O(m · n) hai.

Aam galti: $x$ ka mean sab recipes ke liye ek hi baar nikalna. Jis recipe ke bade runs crash hue, uska mean chhota hota hai.

**Dono axes logarithm hon to power law seedhi line hai.**
