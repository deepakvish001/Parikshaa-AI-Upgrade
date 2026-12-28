## Samasya

**Har photo ke har channel ko 0 se 1 tak ka ek knob do jo poori photo par nirbhar ho, aur batao ki knobs kitne band hain.**

```text
Input       Output
1           0.50320443
1 2 1 2 1   0.50000000 1.50000000
1 3         4.38635147 1.46211716
6 2
1 -0.5
1
1
1
-1 0
```

Means 2 aur 4 se h = 1 aur u = (0, 1) banta hai, isliye channel 1 aadha ho jaata hai aur channel 2 lagbhag 73 percent bachta hai.

## Samasya samjho

- Knob ek photo ke ek channel ka hota hai, poore dher ka kabhi nahi.
- Ek channel ke saare numbers ek hi knob se multiply hote hain, isliye channel ke andar ka pattern wahi rehta hai.
- Saare knobs poore khule hon to `shut` 0 hai, aur band hone par bina seema badhta hai.

> **Note:** Patli layer mein sirf r numbers hain, isliye block mein lagbhag 2 · C · r weights lagte hain. Aam layer ke saamne ye kam hai.

## Hal tak pahuncho

### Example 1: do mic

Channel means 1 aur 5, W1 = (1, 1), b1 = −4: h = 2. W2 = (1, −1) aur b2 = (−2, 2) ke saath u = (0, 0). Dono knobs 0.5 hain aur shut ln 2 hai, lagbhag 0.6931.

**Kyun ye example?** Ek h ke liye dono channels lagte hain, isliye ek tez channel doosre dheeme channel ka knob badal sakta hai.

### Brute force

Photos, channels aur pixels par loop chalao. Ye sahi hai, par Python ko har number aur har weight ke liye ek step chahiye.

### Optimal

Aakhri do axes par mean lekar (N, C) table banao. W1 transposed se multiply karo, b1 jodo, 0 par kaato, W2 transposed se multiply karo aur b2 jodo. Phir `logaddexp` se ln(1 + e^(−u)) nikaalo. Uske negative ka exponent knob hai, channels par uska mean `shut` hai. Knobs ko 1 lambai ke do axes do aur multiply karo.

## Code likho

Input padho, `turn_knobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N C H W + N C r) hai aur extra space O(N C H W) hai.

Aam galti: Bane hue knob ka logarithm lena. u = −1000 par knob 0 rakha jaata hai aur logarithm infinite ho jaata hai, jabki asli value 1000 hai.

**Poori photo suno, har channel ke liye ek number tay karo, aur logarithm ko rounded 0 se door rakho.**
