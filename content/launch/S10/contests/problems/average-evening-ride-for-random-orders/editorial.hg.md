## Samasya

**Store se k random jagahon tak, bina wapas aaye, sabse chhoti ride ki average lambai nikaalo.**

```text
Input   Output
3 2     111111117
1 3
1 5
```

Teen jagah aur do orders me nau barabar chance wale outcomes hain. Unki sabse chhoti rides ka jod 46 hai.

## Samasya samjho

- Order wali jagahon ko theek wahi roads chahiye jo store se unke raaston par hain.
- Wapas aane wali ride har zaroori road do baar chalti hai.
- Aakhri delivery par rukne se sabse door wali jagah se ghar ka raasta bach jaata hai.

> **Note:** Visits ka kram kabhi banana nahi padta. Sirf roads aur sabse badi doori matter karti hai.

## Hal tak pahuncho

### Example 1: ek fork

Store ke do arms lo, lambai 2 aur 6, aur dono sire order hue hon. Wapas aane wali ride 2 · (2 + 6) = 16 hai. Rider door wale sire par rukta hai aur 6 bachata hai, to ride 10 hai: 2 jaana, 2 wapas, phir 6.

**Kyun ye example?** Sabse door wali jagah par khatam karna sahi hai, aur ye walk bachat dikhata hai.

### Brute force

Order wali jagahon ka har set dekho, uske chunaav gino, aur visit ka har kram try karo. Thodi si jagahon ke baad ye bekaar hai.

### Optimal

Sabse chhoti ride = zaroori roads ka do guna minus sabse badi doori. Expectation linear hai, to dono hisse alag nikaalo. Jis road ke neeche `s` jagah hain wo tab tak zaroori hai jab tak saare orders unhe chhod na den. Sabse badi doori ke liye dooriyan sort karo: saare orders pehli `j` jagahon me hon iska chance `(j/n)^k` hai, aur do aisi values ka fark j-th ke sabse badi hone ka chance hai.

## Code likho

Input padho, `eveningRide` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:average-evening-ride-for-rando-run]]

Time complexity O(n log k + n log n) hai aur extra space O(n) hai.

Aam galti: dooriyon ko prime se modulo karke phir sort karna, ya unhe 32 bits me rakhna.

**Mushkil sabse chhoti ride ko do baar chali roads minus ek bacha raasta samjho.**
