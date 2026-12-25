## Samasya

**Batao ki posts ki do lists ek hi polygon batati hain ya nahi.**

```text
Input   Output
5       YES
0 0
2 0
4 0
4 3
0 3
4
4 3
4 0
0 0
0 3
```

Pehli list me `(2, 0)` wala post corner nahi hai. Bache chaar corners doosri list jaise hi hain, bas ulti direction me.

## Samasya samjho

- List kahin se bhi shuru ho sakti hai aur kisi bhi taraf ja sakti hai.
- Side ke beech wale posts corners nahi hain.
- Jagah matter karti hai: khiski hui copy alag zameen hai.

> **Note:** Area aur perimeter barabar hona kuch saabit nahi karta, aur corners ka same set bhi nahi.

## Hal tak pahuncho

### Example 1: ek square, do baar likha

List A hai (0,0), (2,0), (2,2), (0,2). List B hai (2,2), (2,0), (1,0), (0,0), (0,2). B me (1,0) ka cross product zero hai, to wo hat-ta hai. B clockwise chalti hai, to ulta karke (0,2), (0,0), (2,0), (2,2) milta hai. Dono ko (0,0) se shuru karo to kram same hai.

**Kyun ye example?** Isme teeno steps lagte hain: post hatana, ulta karna aur ghumana.

### Brute force

Beech wale posts hata kar doosri list ke har corner ko start maano, dono directions me, aur milao. 20000 corners par ye karodon comparisons hain.

### Optimal

Post seedhi side ke andar tabhi hai jab uske aas-paas ke dono padosiyon ka cross product zero ho. Unhe hatane ke baad zameen ki ek hi corner list bachti hai, bas start aur direction ka farak. Direction area ke sign se ya sabse chhote corner ke turn se tay karo, jo hamesha convex hota hai. Start sabse chhote corner par rakho, jo unique hai. Ab same zameen same list deti hai.

## Code likho

Input padho, `sameLand` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-surveys-same-land-plot-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sorted corners milana. Wahi paanch points do alag simple polygons me jode ja sakte hain.

**Dono lists ko ek standard form me lao, phir milao.**
