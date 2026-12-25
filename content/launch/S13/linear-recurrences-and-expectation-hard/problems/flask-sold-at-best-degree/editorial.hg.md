## Samasya

**Sabse bada expected profit nikaalo jab temperature fair tareeke se chalta hai, rukne me gas lagti hai, aur zyadatar degrees par bech sakte hain.**

```text
Input        Output
4 3          9 2
0 1 3 -1 8   1 1
1 1 1        3 1
3 1 2
```

Degree 3 par koi nahi khareedta, to ek minute ki gas deni padti hai. Uske baad 8 ya degree 2 par 3 milte hain, aur 11/2 - 1 = 9/2.

## Samasya samjho

- Plan temperature par nirbhar ho sakta hai.
- `-1` wala degree `i` price 0 nahi hai; wahan rukna hi padta hai.
- Minute ki gas us degree par nirbhar hai jahan minute shuru hota hai.

> **Note:** Sirf abhi ka temperature matter karta hai. Isliye best plan bechne ke degrees ka ek set hai, aur start se sirf left aur right ke agle wale gine jaate hain.

## Hal tak pahuncho

### Example 1: do prices ke beech ek band degree

n = 3, prices 0, 5, -1, 9 aur gas 1, 2 lo. h 0, 0, 2, 8 hai. Shifted prices 0, 5 aur 1 hain. Degree 2 par hull 5 aur 1 ke theek beech hai, yaani 3. h = 2 jodo: profit 5. Check: (5 + 9)/2 - 2 = 5.

**Kyun ye example?** Shifted hull aur seedha hisaab ek hi number dete hain.

### Brute force

Start ke dono taraf bechne ke degrees ke saare pairs try karo. 50000 degrees me ek start ke liye hi karodon pairs hain.

### Optimal

Bina gas ke pair l, r ka profit unke prices ke beech ki seedhi line hai, to best profit upper concave hull hai. Gas ke saath h aisa chuno ki neighbours par uska average h[i] + c[i] ho. Tab paisa, a[i] - h[i] ki tarah dekha jaaye, fair game jaisa badalta hai. Khule shifted points ka hull ek baar stack se banao, aur har start ke liye h[s] jodo.

## Code likho

Input padho, `bestPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flask-sold-at-best-degree-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: band degree ko price 0 ya -1 dena. Use hull se bahar rakho.

**Game ko tab tak shift karo jab tak wo fair na ho, phir rukne ki best value ek concave hull hai.**
