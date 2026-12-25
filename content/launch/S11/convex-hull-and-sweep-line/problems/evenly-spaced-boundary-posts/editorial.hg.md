## Samasya

**Batao kitne posts jodne padenge taaki rassi ki har side par gaps barabar hon.**

```text
Input   Output
7       1
0 0
6 0
6 6
0 6
2 0
6 3
1 1
```

Rassi side 6 ka ek square banati hai. Sirf neeche wali side uneven hai, gaps 2 aur 4 ke saath. Distance 4 par ek post usse theek kar deta hai, isliye jawab 1 hai.

## Samasya samjho

- `xs[i]` aur `ys[i]` ek post hain; do posts ek point par nahi hote.
- Side ek corner se dusre corner tak jaati hai, aur us par aur posts ho sakte hain.
- Sides alag-alag hain: har side apna gap chunti hai.

> **Note:** Kam naye posts matlab bada gap, to har side ke liye wo sabse bada gap chahiye jo har purane post par pade.

## Hal tak pahuncho

### Example 1: do beech wale posts wali ek side

(0, 0) se (12, 0) tak ki side lo jis par 4 aur 10 par posts hain. Step counts 4, 10 aur 12 hain. Inka gcd 2 hai, to posts 0, 2, 4, 6, 8, 10, 12 par honge. Corners ke beech 5 posts hue, jinme 2 pehle se hain, to 3 naye chahiye.

**Kyun ye example?** Purane gaps 4, 6 aur 2 hain. Aam taur par sabse achha gap kisi purane gap ke barabar hona zaroori nahi; hamesha sirf gcd chalta hai.

### Brute force

Posts ke har jode ko side maan kar baaki posts check karo. 30000 posts par ye bahut slow hai.

### Optimal

Posts sort karke lower aur upper chain banao, aur pop sirf strict galat turn par karo, taaki beech wale posts bache rahein. Har chain ko seedhe hisson me kaato. Start corner se kisi post ka lattice step `gcd(dx, dy)` hai. Naya post lattice point hona chahiye, aur jis barabar gap par saare purane posts aate hain wo unke saare steps ko divide karta hai, isliye best gap unka gcd hai. Hisse ko corners ke beech `full / gap - 1` posts chahiye; jo pehle se hain unhe ghatao. Agar saare posts ek line par hain, to sirf ek chain chalo.

## Code likho

Input padho, `postsToAdd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:evenly-spaced-boundary-posts-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: strict hull banakar beech wale posts kho dena, ya seedhi line wale case ko do baar ginna.

**Lattice segment par barabar spacing gcd ka sawaal hai.**
