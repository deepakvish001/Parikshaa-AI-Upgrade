## Samasya

**Khamba aur posts ke har pair se bane triangles ke double area jodo.**

```text
Input   Output
4       6
1 0
0 1
-1 0
0 -2
```

Chaar posts se chhe pairs bante hain. Unka jod 6 hai. Do pairs khambe se guzarti ek line par hain aur zero dete hain.

## Samasya samjho

- Har pair ek baar gina jaata hai.
- Jawab absolute cross products ka jod hai.
- Overlap karne wale jhande alag-alag gine jaate hain.

> **Note:** Jhande overlap karte hain, to ye kisi ek shape ka area nahi hai.

## Hal tak pahuncho

### Example 1: palatne ke baad teen posts

Posts (2,0), (1,1) aur (0,-3) lo. Teesra palat kar (0,3) banta hai. Angle se kram (2,0), (1,1), (0,3) hai. Sum (0,0) se shuru. (2,0): total 0. (1,1): cross((2,0),(1,1)) = 2. Sum (3,1). (0,3): cross((3,1),(0,3)) = 9. Total 11, jo pairs se 2 + 6 + 3 hi hai.

**Kyun ye example?** Isme ek palta hua point hai aur dikhta hai ki running sum do pairs ek saath sambhalta hai.

### Brute force

Har pair nikalo. 50000 posts par ye sau crore se zyada cross products hain.

### Optimal

Kisi point ko uske ulte point se badalne par har `|cross|` same rehta hai. To saare points ko 0 se 180 degree wale half plane me laao. Angle se sort karo. Ab pehle wale p aur baad wale q ke liye `cross(p, q) ≥ 0` hai, to absolute value nahi chahiye. Cross product linear hai: pehle walon ke liye `cross(p, q)` ka jod `cross(S, q)` hai, jahan S unka vector sum hai. Ek pass me total mil jaata hai.

## Code likho

Input padho, `totalCloth` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-flags-for-every-lamp-pa-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: absolute value ko running sum ke bahar rakhna, ya bina fold kiye poore circle me sort karna.

**Kram se absolute value hatao, phir vectors pehle jodo.**
