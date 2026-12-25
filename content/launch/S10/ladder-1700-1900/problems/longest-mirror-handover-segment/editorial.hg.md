## Samasya

**Har range me wo sabse lamba tukda nikaalo jo partner letters me mirror hota ho.**

```text
Input                        Output
5 4                          3
acbab                        2
bacdefghijklmnopqrstuvwxyz   1
1 5                          0
2 5
1 2
1 1
```

`acbab` me tukda `acb` chalta hai kyunki `c` apna partner hai aur `a` ka jodidaar `b` hai.

## Samasya samjho

- Position `i` ka match position `k-1-i` se hota hai.
- Akela letter tabhi ginta hai jab wo apna partner ho.
- Dono siron se ek-ek letter katne par tukda valid rehta hai.

> **Note:** Jodi dono taraf se hai, isi wajah se palindrome scan ab bhi sahi chalta hai.

## Hal tak pahuncho

### Example 1: ek chhota log

Maano `a` aur `b` partner hain aur log `aabb` hai. Beech se `a` aur `b` match, phir `a` aur `b`, to wahan radius 4 letters ka hai. Doosre `a` ke around kuch nahi banta, kyunki `a` apna partner nahi.

**Kyun ye example?** Isse dikhta hai ki odd tukde namumkin ho sakte hain jabki lambe even tukde maujood hon.

### Brute force

Har range ka har tukda check karo. Har query par cubic kaam hai.

### Optimal

Letters ke beech separator likho taaki har centre ka ek radius ho. Partner rule symmetric hai, to Manacher ka mirror step sahi rehta hai aur saare radii `O(n)` me milte hain. Valid lengths 2 ke step me ghatti hain, isliye odd aur even par alag binary search karo. Length `L` fit hai agar us parity ka koi centre, dono siron se kam se kam `L` door, radius `L` ya zyada rakhe: ek range maximum.

## Code likho

Input padho, `longestHandover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-mirror-handover-segmen-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: Saari lengths par ek hi binary search chalana, jabki length 2 ke bina bhi length 3 ho sakti hai.

**Palindrome scan ko bas aisa matching rule chahiye jo ulta bhi chale.**
