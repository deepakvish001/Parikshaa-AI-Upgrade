## Samasya

**Ek hi junction se alag taraf jaane wale do barabar lambai ke neeche wale safar ka sabse bada total batao.**

```text
Input                   Output
10                      4
1 2 -1 3 4 5 -1 6 7 8
```

Junction 2 ke left me 3 sections aur right me 2 hain. Dono trolleys 2-2 chalti hain, total 4.

## Samasya samjho

- Sections gine jaate hain, junctions nahi.
- Dono trolleys start junction ki alag sides use karti hain.
- Trolley line khatam hone se pehle bhi ruk sakti hai.

> **Note:** Jab tree ki sabse lambi walk ki dono arms alag hon, tab wo jawab nahi.

## Hal tak pahuncho

### Example 1: ek lambi aur ek chhoti arm

`3 1 4 5 -1 -1 -1 6` lo. Top junction ki left side 3 sections lambi hai (1, 5, 6) aur right side 1 section (4). Chhoti side 1 deti hai, to offer 2. Junction 1 ke right me kuch nahi, to wo 0 deta hai. Jawab 2.

**Kyun ye example?** Yahan sabse lambi walk 4 sections ki hai, par barabar safar sirf 2 deta hai.

### Brute force

Har junction par har side ki har sambhav lambai likho aur dono me milne wali sabse badi lo. Har junction ke liye dohrana O(n^2) hai.

### Optimal

Ek side `a` sections tak aur doosri `b` tak jaati ho, to trolley pehle bhi ruk sakti hai, to har chhoti lambai bhi sambhav hai. Sabse achchi barabar lambai `min(a, b)` hai aur total uska dugna. Bottom-up walk se har side ki pahunch lo, har junction par offer record karo, aur badi side plus 1 lautao. Har junction ek baar, O(n).

## Code likho

Input padho, `longestEqualRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:equal-trolley-runs-from-one-ju-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: diameter ki tarah dono sides jod dena. Isse trolleys alag-alag doori chalti hain.

**Ek hi bottom-up walk kai sawaal hal karti hai; bas record karne wali line badalti hai.**
