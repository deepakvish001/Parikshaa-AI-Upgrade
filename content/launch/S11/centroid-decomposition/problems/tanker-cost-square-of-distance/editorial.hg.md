## Samasya

**Junctions ke on/off ke beech, tank se saare khule junctions tak distances ke square ka sum batao.**

```text
Input   Output
4 6     4
1 2     5
2 3     5
3 4     5
1 1
2 3
1 4
2 3
2 2
2 3
```

Junction 3 se khula junction 1 2 pipes door hai, to kharcha 4. Junction 4 isme 1 jodta hai. Junction 2 se dono 1 aur 2 pipes door hain.

## Samasya samjho

- `1 v` junction `v` ki haalat palat deta hai.
- `2 u` total kharcha poochhta hai, kuch badalta nahi.
- Ek line ka kharcha uski distance ka square hai.

> **Note:** Jawab lagbhag `6 · 10^13` tak ja sakta hai, to 64-bit number lo.

## Hal tak pahuncho

### Example 1: ek junction ke peeche do lines

Junction `c` se 1 aur 3 door do khuli lines lo, aur tank doosri taraf `c` se 2 pipes door. Distances 3 aur 5 hain, to kharcha 34. Count 2, sum 4 aur square sum 10 se: `2·4 + 2·2·4 + 10 = 34`.

**Kyun ye example?** Teen rakhe hue numbers lines ko dobara dekhe bina jawab de dete hain.

### Brute force

Har tank event par poora tree ghoomo. 40000 junctions aur events par ye ek billion se zyada steps hain.

### Optimal

Centroid tree banao: har junction ke upar zyada se zyada 16 centroids hote hain. `u` se kisi line ka raasta sabse upar wale common centroid `c` se guzarta hai, to length `a + b` hai, aur `(a + b)² = a² + 2ab + b²`. Har `c` par uske hisse ke khule junctions ka count, `S1 = Σb` aur `S2 = Σb²` rakho, aur har branch ke liye bhi yahi teen (`c` se naape hue). Flip `v` ke upar wale har centroid par inhe badalta hai. Query `u` ke upar har `c` par `cnt·a² + 2a·S1 + S2` jodti hai, hissa minus `u` wali branch lekar.

## Code likho

Input padho, `filling_costs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tanker-cost-square-of-distance-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: `u` wali branch ghatana bhoolna; uski lines neeche apne asli, chhote raaste se ginti hain.

**Centroid ke paar distances ka polynomial jodna ho to uske moments rakho.**
