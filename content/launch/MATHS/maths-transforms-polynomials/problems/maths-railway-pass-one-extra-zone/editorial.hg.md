## Samasya

**Har pass size ke liye best value aur use paane wale passes batao, jab train ka ek zone bahar ho sakta hai.**

```text
Input   Output
2 3     5 1
3 10    15 2
1 4     15 1
0 1
```

Khaali pass max ek zone wali trains cover karta hai. Ek zone wala pass teeno trains cover karta hai.

## Samasya samjho

- `zones[i]` train `i` ke zones ka bit mask hai.
- Train tabhi cover hoti hai jab uska max ek zone pass me na ho.
- 0 se m tak har size ki apni line hai.

> **Note:** Sum over subsets har mask ke liye uske andar ke saare masks ki values jodta hai, ek bit par ek baar.

## Hal tak pahuncho

### Example 1: do zones aur ek train

Zones 0 aur 1 wali ek train lo, fare 7. Zone 0 wale pass me sirf zone 1 missing hai, to wo cover karta hai, aur zone 1 wala bhi. Khaali pass me do zones missing hain, to value 0 hai.

**Kyun ye example?** Isse dikhta hai ki ek zone missing chalta hai, do nahi.

### Brute force

Har pass ke liye har train check karo. Ye 262144 guna 50000 checks hain, bahut slow.

### Optimal

Do tables `none` aur `one` rakho. Bits ek-ek karke process karo. Bit wala mask doosre half ko dono tables me jodta hai. Bina bit wale ke `one` me bit wale half ka `none` bhi judta hai, kyunki wo bit ab bahar hai. Phir masks ko size se group karo.

## Code likho

Input padho, `bestPasses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-railway-pass-one-extra-z-run]]

Time complexity O(n + m · 2^m) hai aur extra space O(2^m) hai.

Aam galti: ek zone zyada wale saare passes ke subset sums jodna, jisse andar wali trains kai baar gin jaati hain.

**Sum over subsets me doosri layer ek element ko bahar rehne deti hai.**
