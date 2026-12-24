## Samasya

**Do pakke khambon ke beech ke saare khambe nikaalne ka sabse sasta kram nikaalo.**

```text
Input     Output
4         23
4 2 3 5
```

Khambe 4, 2, 3, 5 hain. Pehle 2 nikaalne ka kharch 2 × 4 = 8, aur phir 3 ke padosi 4 aur 5 hain, kharch 15. Total 23 doosre kram ke 25 se kam hai. To sabse kam total 23 hai.

## Samasya samjho

- Dono sire wale khambe kabhi nahi hilte.
- Kharch us samay ke padosiyon se banta hai, pehle wale padosiyon se nahi.
- Har temporary khamba theek ek baar nikalta hai.

> **Note:** Kharch me nikaale gaye khambe ki oonchai aur oonche padosi ki oonchai lagti hai.

## Hal tak pahuncho

### Example 1: ek ooncha khamba jise jaldi jaana chahiye

3, 1, 6, 3 lo. Pehle 1 nikaalne ka kharch 1 × 6 = 6, phir 6 ka 6 × 3 = 18, total 24. Pehle 6 nikaalne ka 6 × 3 = 18, phir 1 ka 1 × 3 = 3, total 21. Doosra kram behtar hai, kyunki 1 ab oonchi deewar ke bagal me nahi.

**Kyun ye example?** Isse dikhta hai ki abhi sabse sasta khamba nikaalna hamesha sahi nahi.

### Brute force

Agle ke liye har temporary khamba aazmaao. Ye factorial jitne kram hain, 298 khambon ke liye namumkin.

### Optimal

Ulta socho. Khade khambon `i` aur `j` ke beech koi `k` sabse aakhri me nikalta hai. Us waqt uske padosi `i` aur `j` hain, to kharch `h[k] × max(h[i], h[j])` hai. Usse pehle `i..k` aur `k..j` ek doosre ko chhoote hi nahi. To `dp[i][j]` sabse achha `dp[i][k] + dp[k][j] + h[k] × max(h[i], h[j])` hai. `i` aur `j` ki doori ke kram me bharo.

## Code likho

Input padho, `removalCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bridge-poles-taller-neighbour-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: pehle nikalne wala khamba chunna; tab dono taraf phir bhi ek doosre par tikki rehti hain.

**Agar hataane se padosi badalte hain, to aakhri hataai jaane wali cheez fix karo.**
