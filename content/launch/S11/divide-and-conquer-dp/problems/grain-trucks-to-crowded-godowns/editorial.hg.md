## Samasya

**Kheton ko kram se godowns me aise baanto ki carting aur fine ka total sabse kam ho.**

```text
Input   Output
3 2     17
1 5
2 4
8 3
2 6
9 10
```

Khet 1 aur 2 godown 1 jaate hain, jo tab room se 3 quintal upar hai. Khet 3 godown 2 jaata hai. Total 5 plus 9 plus 3, yaani 17.

## Samasya samjho

- Ek godown kheton ka ek lagataar hissa leta hai, aur hisse godown ke kram me chalte hain.
- Hissa khaali ho sakta hai, to galat jagah wale godown ko chhoda ja sakta hai.
- Fine jagah se upar ke quintals ka square hai.

> **Note:** Ek khet do godowns me nahi bat sakta.

## Hal tak pahuncho

### Example 1: ek bheed wala godown

km 0 aur 3 par 4-4 quintal wale do khet lo. Ek godown km 0 par room 4, doosra km 3 par room 4. Har khet apne godown me jaaye to kharcha 0. Dono pehle me jaayein to carting 12 aur fine 16.

**Kyun ye example?** Isse dikhta hai ki fine anaaj ko door kaise dhakelta hai.

### Brute force

Har godown aur har prefix ke liye har pichhla prefix try karo. 20 godown aur 3000 khet par ye karib 90 million steps hain.

### Optimal

`dp[j]` ko pehle `j` kheton ka best kharcha maano. Ek godown ke liye nayi value `p` par best hai: `dp[p]`, plus khet `p+1` se `j` ki carting, plus unke total ka fine. Carting prefix ka difference hai, to `j` badalne par wo `p` ki tulna nahi badalti. Fine run ke total ka convex function hai. `j` badhne par der wali shuruaat ko pehle wali se zyada fayda hota hai, isliye best `p` left nahi jaata. Beech wala `j` solve karo, phir `p` ki range baanto.

## Code likho

Input padho, `leastCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:grain-trucks-to-crowded-godown-run]]

Time complexity O(m · n log n) hai aur extra space O(n) hai.

Aam galti: Khaali hisse mana karna, ya excess ka square 32-bit number me lena.

**Block ke total par convex charge ho to best split point ek hi disha me chalta hai.**
