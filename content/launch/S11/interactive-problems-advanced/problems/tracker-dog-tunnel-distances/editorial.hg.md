## Samasya

**Zyada se zyada floor(log2 n) + 1 distance sawaalon me secret kamra dhundo.**

```text
Input               Output
10 7                7
1 1 2 2 3 3 4 4 6
```

Entrance par dog batata hai ki kamra 2 surang door hai. Badi taraf ka dead end dikhata hai ki raasta entrance par alag hota hai, aur ek aur dead end dikhata hai ki room 3 par, to kamra 7 hai.

## Samasya samjho

- `ask(v)` sirf doori deta hai, direction kabhi nahi.
- Har kamre ke neeche zyada se zyada do kamre hain.
- Limit kamron ki har halving par lagbhag ek sawaal hai.

> **Note:** Entrance se doori hi depth hai, aur wo har agle step me kaam aati hai.

## Hal tak pahuncho

### Example 1: ek line aur ek side branch

Line 1, 2, 3, 4, 5 aur room 3 ke neeche room 6 lo, secret 6 hai. Dog entrance se 3 batata hai. Bada path room 5, depth 4, par khatam hota hai. Wahan dog 3 kehta hai. To branch depth (3 + 4 - 3) / 2 = 2 hai, yaani room 3. Uska doosra child room 6, depth 3 par hai, wahi jawab.

**Kyun ye example?** Isse dikhta hai ki do doori se raaste alag hone ki jagah milti hai.

### Brute force

Ek-ek kamra neeche utro aur poochho kaunsi taraf paas hai. Lambi surang me 17 ki jagah lagbhag n sawaal lagte hain.

### Optimal

Entrance par poochhkar depth d lo. Har kamre me bade subtree wale child ko badi taraf kaho. Maujooda top kamre se badi taraf chalte hue dead end z tak jao aur wahan poochho. Secret kamra ye path depth (d + depth[z] - jawab) / 2 par chhodta hai. Agar ye depth d ke barabar hai to wahi path wala kamra hai. Warna wo us kamre ke doosre child me hai, jisme aadhe se zyada kamre nahi. Wahan se dohrao.

## Code likho

Input padho, `findRoom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tracker-dog-tunnel-distances-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bade ki jagah koi bhi child lena, jisse sawaal ke baad lagbhag poora tree bach sakta hai.

**Leaf se ek doori batati hai ki target ka raasta path se kahan alag hota hai.**
