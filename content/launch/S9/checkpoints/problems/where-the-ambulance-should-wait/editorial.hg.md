## Samasya

**Real point `p` chuno taaki `w[i] * |x[i] - p|` ki sabse badi `k` values ka sum sabse chhota ho.**

```text
Input   Output
4 2     10.000000000
0 1
2 1
4 1
10 1
```

Sirf 0 aur 10 wale gaon kam se kam 10 score majboor karte hain, aur `p = 5` wahi deta hai.

## Samasya samjho

- `p` poora number hona zaroori nahi.
- Sirf sabse bade `k` risks judte hain, aur kaunse gaon hain ye `p` ke saath badalta hai.
- `k = n` par ye weighted median hai, `k = 1` par minimax point.

> **Note:** `k` gaon ke fixed group ka risk sum `p` me convex hai. Score in sums me sabse bada hai, aur convex functions ka maximum convex hota hai.

## Hal tak pahuncho

### Example 1: ek door urgent gaon

Gaon (0, 1) aur (6, 2), `k = 1` lo. Risks `p` aur `2(6 - p)` hain. Bada wala wahan sabse chhota hai jahan dono milte hain: `p = 12 - 2p`, to `p = 4` aur score 4.

**Kyun ye example?** Best point kisi gaon par nahi hai, wo do risks ke balance se aata hai.

### Brute force

Har gaon aur har point jahan do risks barabar hain try karo. Ye lagbhag `n^2` points hain, har ek par sort.

### Optimal

Score me ek hi ghaati hai, to ternary search chalta hai. Sabse left aur right gaon ke beech range rakho, andar do points lo, aur kharab wale ke paar ka tihai hissa hata do. Sattar rounds 10000 ki range ko zaroori error se bahut chhota kar dete hain. Har evaluation risks banata hai aur sort karta hai, ya selection se `k` sabse bade nikalta hai.

## Code likho

Input padho, `bestCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:where-the-ambulance-should-wai-run]]

Time complexity O(n log n · 70) hai aur extra space O(n) hai.

Aam galti: weighted median par bharosa karna, ya sirf gaon ya poore kilometre dhoondhna.

**Sabse bade k convex functions ka sum bhi convex hai, to uski ghaati dhoondho.**
