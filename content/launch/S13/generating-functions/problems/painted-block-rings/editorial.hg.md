## Samasya

**Har length ki chains ki ginti se har length ki painted rings ki ginti nikaalo.**

```text
Input     Output
4 3       0 6 24 54
1 2 3 5
```

Record ka matlab hai length 1 ka ek block aur length 2 ka ek block. Length 2 ke liye sirf do chhote blocks chalte hain, aur unki 3 · 2 paintings hain.

## Samasya samjho

- `T_i` bina paint wali blocks ki lines ginta hai.
- Ring ki jagah numbered hain, to ghumayi hui ring nayi ring hai.
- Ek block ki ring kabhi allowed nahi.

> **Note:** Kinds sirf prime ke modulo me pata hain, aur itna kaafi hai.

## Hal tak pahuncho

### Example 1: length 1 ki ek kind, length 3 ki ek kind, do paints

Length 4 lo. Chaar chhote blocks ki 2 paintings hain. Ek chhota aur ek lamba block 4 tareeke se aa sakte hain, har ek me 2 paintings, to 8. Jawab 10 hai.

**Kyun ye example?** Dono blocks ki length alag hai, to dikhta hai ki har shuruaat gini jaati hai.

### Brute force

Kinds ek ek length karke nikaalo, phir ring block by block banao. n = 50000 par ye karib 5 billion steps hain.

### Optimal

C ko kinds ki series maano. Chain blocks ki koi bhi line hai, to T = 1/(1 - C) aur C = 1 - 1/T. Ring me jagah 1 wala block dekho. Uski length l ho to wo wahan l tareeke se aa sakta hai, isse series xC' banti hai. m blocks ki ring ki q^m + (-1)^m q paintings hain, jahan q = k - 1. Saare m par jodo: baaki ring q/(1 - qC) - q/(1 + C) hai. To teen inverse aur ek product chahiye.

## Code likho

Input padho, `countRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:painted-block-rings-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: factor l bhool jaana. Tab sirf wo rings gini jaati hain jinme koi block jagah 1 se shuru hota hai.

**Lines ki series ka inverse akele blocks wapas de deta hai.**
