## Samasya

**Do bagichon ke beech un walks ki ginti ke bahut se sawaalon ke jawab do jinki lambai ek window me ho.**

```text
Input     Output
2 2       4
0 1       2
1 1
1 2 1 3
1 1 0 2
```

Bagiche 1 se bagiche 2 tak lambai 1, 2 aur 3 ke liye ginti 1, 1 aur 2 hai.

## Samasya samjho

- Graph saare sawaalon me wahi hai, sirf bagiche aur window badalte hain.
- `hi` 10^18 ho sakta hai.
- Window do ginti ka antar hai: `hi + 1` se chhoti lambaiyan minus `lo` se chhoti lambaiyan.

> **Note:** Gali ki ginti `ways[i][j]` seedha matrix ki entry ban jaati hai.

## Hal tak pahuncho

### Example 1: teen galiyon wala ek bagicha

3 galiyon se 0, 1, 2 minute ki sair 1, 3, 9 hain. Window 1 se 2 ka jawab 12 hai, yaani 13 minus 1.

**Kyun ye example?** Isse do sum ka antar dikhta hai.

### Brute force

Ginti ki row ko ek-ek minute aage badhao aur window ke andar jodte jao. Cost `hi` ke saath badhti hai, to ye namumkin hai.

### Optimal

`F(N)` matlab `N` minute se chhoti sairon ki ginti. `P(j)` `2^j` minute ki matrix hai, aur `S(j)` 0 se `2^j - 1` minute tak ki saari matrices ka jod. Ye double hote hain: `S(j+1) = S(j) + S(j)·P(j)`. 60 level ek baar banao. Ek sawaal me bagiche `s` ki row se shuru karo. `N` ke har 1 bit par row guna `S(j)` ka column `t` jodo, phir row ko `P(j)` se guna karo. Row guna matrix ka cost `k²` hai, `k³` nahi.

## Code likho

Input padho, `windowWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-strolls-inside-time-win-run]]

Time complexity O(k³ · 60 + q · k² · 60) hai aur extra space O(k² · 60) hai.

Aam galti: har sawaal ke liye nayi matrix power banana, jo har baar `k³` leti hai.

**Powers ek baar banao, phir unme sirf row chalao.**
