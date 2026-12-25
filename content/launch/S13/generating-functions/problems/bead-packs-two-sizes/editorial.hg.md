## Samasya

**Kul weight n wale beads ke wo sets gino jinme har weight ke beads ki ginti a aur b ke packs se ban sakti ho.**

```text
Input   Output
1       2
9 2 5
```

Total 9 odd hai, to 5 ka ek pack hona hi hai. Baaki 4 gram 2 ke packs se aate hain: weight 1 ke do packs, ya weight 2 ka ek pack, yaani 2 collections.

## Samasya samjho

- Weights par `n` ke siwa koi upar ki seema nahi.
- Sirf har weight ke beads ki ginti maayne rakhti hai, packs nahi.
- `a` aur `b` barabar ho sakte hain ya unka common factor ho sakta hai.

> **Note:** Har sawaal ka apna `n`, `a` aur `b` hai, par partitions ki ek hi table sabke kaam aati hai.

## Hal tak pahuncho

### Example 1: n = 6, packs 2 aur 3 ke

Packs ke chunav: 2i + 3j = 6 se i = 3, j = 0 par P(3) = 3 aur i = 0, j = 2 par P(2) = 2, yaani 5. Correction lcm 6 ke liye 1 ghatata hai. Jawab 4 hai.

**Kyun ye example?** Weight 1 ke chhe beads do tareeke se khareede ja sakte hain, to correction saaf dikhta hai.

### Brute force

Weights par chalo aur har ek ke liye allowed ginti chuno. n = 200000 par ye billions steps hain.

### Optimal

Ek weight ki series (1 - y^L) / ((1 - y^a)(1 - y^b)) hai, jahan L = lcm(a, b): isme har mumkin ginti ek baar hai. y = x^w rakhkar saare w par product P(x^a) P(x^b) / P(x^L) hai, jahan P partitions ginta hai. Series 1/P me terms sirf k(3k ± 1)/2 par hain, signs ke saath. Isi baat se table P bhi banti hai. Phir aise har term ke liye P(i) P(j) jodo jahan ai + bj bache hue ke barabar ho.

## Code likho

Input padho, `countCollections` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-packs-two-sizes-run]]

Time complexity O(n√n) hai aur extra space O(n) hai.

Aam galti: sirf pehla correction term lagana. Do alag weights dono me packs badal sakte hain, isliye saare terms chahiye.

**Ek part ki series ke factors nikaalo, to infinite product jaane-pehchaane tukdon me toot jaata hai.**
