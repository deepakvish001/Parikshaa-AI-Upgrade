## Samasya

**`k` jagah door wali jodiyan palat kar sabse kam kharch me har bag seedha karo.**

```text
Input         Output
6 2           3
DUDUUU
3 1 4 1 5 9
```

D bags jagah 0 aur 2 par hain. Jagah 0 ka button theek inhi do ko palatta hai aur kharch 3 hai.

## Samasya samjho

- Presses ka order matter nahi karta, aur ek button ke do press cancel ho jaate hain.
- Button `i` sirf jagah `i` aur `i + k` ko chhuta hai.
- To belt `gcd(n, k)` chakkaron me bant jaati hai jo ek doosre ko kabhi nahi chhute.

> **Note:** Har press ek chakkar ke do bags palatta hai, to chakkar par D bags ki parity kabhi nahi badalti.

## Hal tak pahuncho

### Example 1: paanch ka ek chakkar

`n = 5`, `k = 1`, D jagah 0 aur 4 par. Jagah 0 se chakkar par chalo to dabne wale buttons 0, 1, 2 aur 3 honge, ya theek baaki wale, yaani sirf button 4. Daam 100, 100, 100, 100 aur 1 ho to jawab 1 hai.

**Kyun ye example?** Pehle mila set sasta nahi hai; uska ulta sasta hai.

### Brute force

Buttons ke saare `2^n` sets try karo. Sirf lagbhag 20 jagah tak chalta hai.

### Optimal

Chakkar par `j`-vi jagah se agli wale button ko `e_j` kaho. Bag theek hota hai jab `e_{j-1} xor e_j` uske D flag ke barabar ho. Aakhri button ka `e` 0 maan lo to baaki har ek flags ki chalti parity ban jaata hai. Ye tabhi sahi band hota hai jab parity even ho. Doosra hal har `e_j` ko ulta karta hai. Chalte hue dono kharch jodo aur chhota lo.

## Code likho

Input padho, `minCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flip-bag-pairs-k-apart-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poori belt ki parity check karna, ya sirf pehla hal rakhna.

**Jab har move do cells chhuta hai, to moves ka graph dekho: uske chakkar aur unki parity.**
