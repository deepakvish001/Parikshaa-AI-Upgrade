## Samasya

**`g` ya zyada door wale `k` crates chuno jinki grade list, aage se compare karne par, sabse badi ho.**

```text
Input               Output
9 4 2               9 9 7 6
3 9 4 8 9 2 7 1 6
```

9 crates, 4 picks aur 2 ke gap par chune grade 9, 9, 7 aur 6 hain.

## Samasya samjho

- Grades line wale kram me rehte hain.
- Chune crates ki positions me kam se kam `g` ka fark hai.
- `-1` matlab `k` crates line me aate hi nahi.

> **Note:** Line me baad ka bada grade, list ke shuru ke chhote grade ki bharpai nahi kar sakta.

## Hal tak pahuncho

### Example 1: maximum me tie

Grades 7, 2, 7, 5 lo, `k = 2` aur `g = 2`. Pehla pick pehle do crates me se ho sakta hai, to position 1 wala 7. Doosra position 3 ya 4 par ho sakta hai aur 7 leta hai. Line 7, 7 hai.

**Kyun ye example?** Isse pehle pick ki range dikhti hai aur ye ki jagah kyun bachani hai.

### Brute force

Positions ka har allowed set aazmao. 50000 crates ke liye sets bahut zyada hain.

### Optimal

Pehla grade baaki sab se zyada maayne rakhta hai, to use un positions me sabse bada banao jo jagah chhodti hain: `n-1-(k-1)g` tak. Barabar grades me sabse baayan lo, kyunki wo aage ke liye sabse chaudi range chhodta hai. Phir range pick ke `g` aage se shuru karke dohrao. Uska daayan sira har baar `g` badhta hai aur baayan kabhi peeche nahi jaata, to ghatte grades ki deque saare maximum kul linear time me deti hai.

## Code likho

Input padho, `bestRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-crate-row-with-gaps-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aam stack lagakar baad ke har crate ko usable ginna. Gap ke saath unme se karib `g` me se ek hi liya ja sakta hai, to zarurat se zyada hat jaata hai.

**Sabse badi list ke liye ek-ek jagah pakki karo aur baaki ke liye bas utni jagah rakho.**
