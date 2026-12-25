## Samasya

**Chuni rows aur chune columns jahan cross karte hain wo block kaise lein aur un cells ko khaali karein?**

```text
Input      Output
1          40 50 60
2 3 1 3    10 20 30
10 20 30   0 0 0
40 50 60
1
0 1 2
```

Sirf shift 1 chuni hai, counters 0, 1 aur 2 ke saath, to `taken` doosri row hai aur wo row zero ho jaati hai.

## Samasya samjho

- `shifts` aur `counters` ka order hi `taken` ke andar ka order hai.
- Ek list mein ek hi entry ho tab bhi result do dimensions wala hai.
- Zero karne ke baad bhi purane amounts bache rahne chahiye.

> **Note:** chune cells saare crossings hain, jodiyan nahi.

## Hal tak pahuncho

### Example 1: chaar cells

Grid `[[1, 2], [3, 4], [5, 6]]` lo, `shifts = [2, 0]` aur `counters = [1, 0]`. Crossings order mein (2,1), (2,0), (0,1), (0,0) hain, to `taken` hai `[[6, 5], [2, 1]]`. Grid `[[0, 0], [3, 4], [0, 0]]` ban jaati hai.

**Kyun ye example?** dono lists ulte order mein hain, isliye answer ka order saaf dikhta hai.

### Brute force

Lists par do loops: `cash[r][c]` save karo aur 0 likho. Ye sabse seedha sahi tareeka hai, har chune cell par ek step, sab Python mein.

### Optimal

Do saade index arrays ke saath `cash[shifts, counters]` unki jodi banata hai: element `i` hai `cash[shifts[i], counters[i]]`, aur alag length ki lists fail hoti hain. `np.ix_` dono lists ko ek column aur ek row mein badalta hai, aur broadcasting har crossing bana deti hai. `cash[np.ix_(shifts, counters)]` padhne par copy banti hai, isliye purane amounts bache rehte hain. Usi expression ko 0 assign karne par `cash` mein hi likha jaata hai.

## Code likho

Input padho, `collect_cash` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h * w) hai aur extra space O(p * q) hai.

Aam galti: `cash[shifts][:, counters] = 0` likhna, jo ek temporary copy bharta hai aur grid waisi hi rehti hai.

**`np.ix_` ka matlab hai har chuni row har chune column ke saath.**
