## Samasya

**`s` ke do barabar padosi blocks me se ek hatane par bachne wali alag strings gino.**

```text
Input    Output
abbcbc   2
```

`abbcbc` me doubled blocks `b b` aur `bc bc` hain. Ek copy hatane par `abcbc` ya `abbc` milta hai.

## Samasya samjho

- Haklahat do barabar blocks saath saath chhodti hai.
- Koi bhi copy hatao, string wahi milti hai.
- Alag block lengths se alag length ke originals bante hain, to wo kabhi takraate nahi.

> **Note:** Sirf same block length wale chunav ek hi original de sakte hain.

## Hal tak pahuncho

### Example 1: ek run jisme kai chunav chhupe hain

`xababab` me `L = 2` lo: positions 1, 2, 3, 4 par `s[j] = s[j+2]`. Ye 4 ki ek run hai, yaani block hatane ki teen jagah, par original ek hi, `xabab`.

**Kyun ye example?** Isse dikhta hai ki jagahein ginna aur originals ginna alag hai.

### Brute force

Har start aur length try karo, block hatao aur string store karo. Ye cubic hai.

### Optimal

`L` fix karo. `i` ya `i'` se `L` letters hatane par same string tabhi milti hai jab beech ke har `j` par `s[j] = s[j+L]` ho. To aisi positions ki har maximal run, jiski length kam se kam `L` ho, theek ek original deti hai. Itni lambi run me `L` ka multiple hota hai. Anchors `0, L, 2L, ...` test karo, hash par binary search se daayein aur baayein badhao, length kam se kam `L` ho to run gino, aur uske end ke aage kood jao. Saare `L` milakar lagbhag `n log n` anchors hain.

## Code likho

Input padho, `countOriginals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stuttering-telegram-possible-o-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: har doubled jagah ginna, ya ek lambi run ko har anchor par dobara ginna.

**Har `L` step par anchor rakhne se length `L` ka har repeated block mil jaata hai.**
