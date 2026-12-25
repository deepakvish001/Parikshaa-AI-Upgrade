## Samasya

**String ke alag non-empty pieces gino.**

```text
Input   Output
aaab    7
```

`aaab` se `a`, `aa`, `aaa`, `aaab`, phir `aab`, `ab` aur `b` milte hain. Ye 7 hain. Baaki har piece inme se hi koi dobara hai.

## Samasya samjho

- Piece lagataar hota hai: beech ke letters chhod nahi sakte.
- Same spelling matlab same piece, chahe wo kahin se shuru ho.
- Jawab zyada se zyada `n(n + 1) / 2` hai, yahan 500500, to 32-bit integer kaafi hai.

> **Note:** Saare letters alag hon to jawab theek yahi sabse badi value hota hai.

## Hal tak pahuncho

### Example 1: ek string jisme ek letter dobara aata hai

`aba` lo. Iske suffix `aba`, `ba` aur `a` hain. `aba` daalo: teen naye nodes, `a`, `ab` aur `aba` ke liye. `ba` daalo: do naye nodes, `b` aur `ba` ke liye. `a` daalo: raasta pehle se hai, to koi naya node nahi. Jawab 5 hai.

**Kyun ye example?** Aakhri suffix kuch nahi jodta, aur isi tarah dobara aane wala piece ek hi baar gina jaata hai.

### Brute force

Saare pieces kaat kar set me rakho. 500500 pieces hain jinme kul karib 170 million letters hain, to unhe copy aur store karna `O(n³)` ka kharcha hai.

### Optimal

Har piece kisi na kisi suffix ki shuruaat hai. Isliye saare suffix ek trie me daalo. Ek node root se ek raasta hai, yaani ek string. Same pieces same raaste par chalte hain, to har alag piece ka ek hi node hai. Root chhod kar bane hue nodes gino. Har suffix ke har letter par ek step, kul `O(n²)`.

## Code likho

Input padho, `countPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-register-differen-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: pieces ko list me rakhna aur har naye piece ke liye poori list dhoondhna. Chhote input par sahi jawab aata hai, par 1000 letters ke liye bilkul bekaar.

**Alag substrings utne hi hain jitne saare suffix wale trie ke nodes.**
