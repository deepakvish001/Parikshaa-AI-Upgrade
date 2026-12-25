## Samasya

**Heights ko aise lagao ki theek `m` dikhein aur unka jod `k` ho, sabse chhote order me.**

```text
Input    Output
6 3 11   1 4 2 3 6 5
```

Dikhne wali heights 1, 4 aur 6 hain. 1 ke baad kuch chhota nahi bacha, 4 ke baad 2 aur 3 aate hain, aur 6 ke baad 5.

## Samasya samjho

- Bachcha tabhi dikhta hai jab wo aage ke sabhi bachchon se lamba ho.
- Sabse lamba bachcha `n` hamesha dikhta hai.
- Sab sahi lines me lexicographically sabse chhoti maangi gayi hai.

> **Note:** `k` lagbhag 5 billion ho sakta hai, isliye 64-bit integers lo.

## Hal tak pahuncho

### Example 1: paanch bachche, teen dikhne wale

`n = 5`, `m = 3`, `k = 9` lo. Bachcha 5 dikhta hai, to do aur heights ka jod 4 chahiye: sirf 1 aur 3. Line hai 1, phir 3, phir chhupa 2, phir 5, phir 4: `1 3 2 5 4`.

**Kyun ye example?** Isse dikhta hai ki dikhne wala set tay hote hi best line bina kisi chunaav ke ban jaati hai.

### Brute force

Sabse chhote order se saare orders aazmao aur pehle sahi par ruko. n! orders hote hain, 10 bachchon ke aage namumkin.

### Optimal

`n` wala koi bhi `m` heights ka set dikhne wala set ban sakta hai: unhe badhte kram me rakho aur har doosre bachche ko kisi lambe ke peeche chhupao. To `n` se chhote `m − 1` alag numbers chahiye jinka jod `k − n` ho. Ye jod `1 + ... + (m−1)` se lekar `m − 1` sabse bade numbers ke jod tak har value le sakta hai, to do checks se `-1` tay hota hai. Sabse chhote set ke liye `1..m−1` se shuru karo aur pehle sabse bade numbers badhao, har ek ko zyada se zyada `n − m`. Sabse chhoti line ke liye har dikhne wale ke baad saari chhoti bachi heights badhte kram me likho.

## Code likho

Input padho, `floatLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parade-float-visible-heights-s-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saare dikhne wale bachche pehle rakh dena. Line sahi hai par sabse chhoti nahi.

**Kya dikhega use jod se chuno, phir baaki ko jitna jaldi aur chhota ho sake chhupao.**
