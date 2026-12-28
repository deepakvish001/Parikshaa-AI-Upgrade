## Samasya

**Do pass mein search, prune aur wapas link karke aisa graph banao jisme har point ke zyada se zyada `R` links hon, phir us par chalkar sawaalon ke jawab do.**

```text
Input            Output
1                2
5 1 3 3 20 2 2   8 1 3
0                10 0 1 3
2                3 3 4
3                3 0 1
6                4
10
4 0 2 1 3
7
-5
```

Coordinate 3 wala point 2 sabse beech mein hai, isliye wahi start hai. Pass 1 ke baad uske links 1 aur 3 hain, kyunki point 1 hi point 0 tak le jaata hai. Alpha 2 ke saath 0 ka link bhi bachta hai, aur graph mein 8 ki jagah 10 links hain.

## Samasya samjho

- Sirf search ke khole hue points candidates hain, uski aakhri list nahi.
- Point ke purane links bhi har prune mein candidates hote hain.
- Shuru ka graph sirf `n` aur `R` par tika hai, isliye har run wahi graph deta hai.

> **Note:** Alpha 1 wala pehla pass chhote links ka saaf graph banata hai. Doosra pass kuch lambe links wapas laata hai, isliye chalne mein kam kadam lagte hain; jab har khola hua point disk se padhna ho to ye maayne rakhta hai.

## Hal tak pahuncho

### Example 1: ek line par ek prune

Point p 0 par hai, candidates 1, 2, 3 aur -4 par hain, alpha 2 hai, R 3 hai. Sabse paas 1 hai: wo rehta hai. 2 ke liye rule poochta hai 2 · 1 ≤ 2, sach, to 2 gaya. 3 ke liye 2 · 2 ≤ 3, jhooth, to 3 candidate bana rehta hai. -4 ke liye 2 · 5 ≤ 4, jhooth. Phir 3 aata hai, phir -4: links 1, 3 aur -4 hain. Alpha 1 hota to 3 bhi chala jaata.

**Kyun ye example?** Isme ek barabari hai aur ek point jise sirf bada alpha bachata hai.

### Brute force

Text ko plain lists se chalao aur har distance phir se napo: 16 coordinates ke 1000 points aur 40 ki list ke saath isme kai seconds lagte hain.

### Optimal

Har faisla distances ki tulna hai, isliye dono taraf square karo: `tenths² · D(c, x) ≤ 100 · D(p, x)` whole numbers mein chalta hai, aur koi root ya rounding tie ko palat nahi sakti. Ek matrix product saari squared distances deta hai. Search mein list ko sorted rakho aur naye points jagah par daalo. Prune mein candidates ek baar sort karo; bacha hua pehla hi agla link hai. `p` ke prune ke baad uske naye links par chalo, har ek mein `p` jodo, aur jis point ke `R + 1` ho gaye use prune karo.

## Code likho

Input padho, `build` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 d + n (L R + R^3)) hai aur extra space O(n^2) hai.

Aam galti: Distances ko square karna aur alpha ko waisa hi chhod dena. Alpha 1 par dono rule ek hain, isliye pehla pass sahi dikhta hai aur sirf doosra bigadta hai.

**Link tabhi rakhne layak hai jab koi paas ka link pehle se us taraf na le jaata ho.**
