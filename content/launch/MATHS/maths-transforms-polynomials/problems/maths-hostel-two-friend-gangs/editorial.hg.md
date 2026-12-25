## Samasya

**Saare arrangements ki ginti se theek do gang wale arrangements gino.**

```text
Input      Output
4          0 1 3 19
1 2 8 64
```

Dosti ke ghere ho to 4 students me 1 + 3 wale 16 batware aur 2 + 2 wale 3 batware hain.

## Samasya samjho

- Saare students alag hain.
- Gang ke structures sirf uske size par depend karte hain.
- Dono gangs ka koi order nahi.

> **Note:** `g` koi bhi residues ki list ho sakti hai, kyunki akele gang ki matching list hamesha milti hai.

## Hal tak pahuncho

### Example 1: teen students, koi bhi ginti

Maano ek student ke 2 structures aur ek jode ke 3 hain. Teen students par do gang ek jodi aur ek akela hote hain: akela chunne ke 3 tareeke, guna 3 guna 2, yaani 18.

**Kyun ye example?** Isse dikhta hai ki pehle chunte hain kaun kahan jayega, phir har gang apna structure chunta hai.

### Brute force

Student 1 ka gang hatao: `c[m] = g[m] - sum C(m-1, k-1) c[k] g[m-k]`. Isme karib n^2 / 2 steps kai multiplications ke saath hain, 50000 ke liye bahut slow.

### Optimal

Ginti ko factorial se bhaag do. Alag students par bina order wale gang akele gang ki series ki power `k!` se bhaag dekar dete hain, to `G = e^C`. Isliye `C' = G'/G`: `G` ka inverse lo, `G'` se multiply karo, integrate karo. Do gang `C^2 / 2` hain. Aakhir me `m!` se multiply karo.

## Code likho

Input padho, `twoGangs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-hostel-two-friend-gangs-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aadha karna bhoolna, jisse har gang ki jodi do baar ginti hai.

**Labelled cheezon par jude hue tukde sab kuch ka logarithm hote hain.**
