## Samasya

**Sirf ek direction me likhi jodiyan gino, aur wo room dhoondho jo sabse zyada me hai.**

```text
Input   Output
4       4 3
0100
0000
1101
0000
```

Line 1 me room 2 hai, aur line 3 me rooms 1, 2 aur 4 hain. In chaar entries me se kisi ka mirror nahi, to 4 jodiyan doubtful hain. Unme se teen me room 3 hai.

## Samasya samjho

- `rows[i][j]` aur `rows[j][i]` ek hi jodi ki baat karte hain.
- Ye do characters alag hon to jodi doubtful hai.
- Tie par sabse chhota room number.

> **Note:** Register ek adjacency matrix hai. Two-way darwazon ke liye wo diagonal ke dono taraf same honi chahiye.

## Hal tak pahuncho

### Example 1: teen rooms jinme do galat entries hain

Lines 010, 000 aur 100 lo. Jodi 1-2 me 1 aur 0 hai, to doubtful. Jodi 1-3 me 0 aur 1 hai, to wo bhi doubtful. Jodi 2-3 me dono zero. Room 1 dono jodiyon me hai. Jawab 2 1 hai.

**Kyun ye example?** Ek jodi diagonal ke upar galat hai aur ek neeche.

### Brute force

Doubtful jodiyon ki list banao, phir har room ke liye list dhoondho. List me 124750 jodiyan ho sakti hain, to ye karib 60 million checks hain.

### Optimal

`j > i` rakhkar har jodi ek baar dekho. Do mirror characters milao. Alag hon to total aur dono rooms me 1 jodo. Aakhir me sabse badi ginti wala pehla room lo, ya total 0 ho to 0.

## Code likho

Input padho, `registerCheck` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-sided-entries-in-the-door-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: saare `i` aur `j` par loop chalana, jisse har jodi do baar gini jaati hai.

**Matrix me `[i][j]` aur `[j][i]` ek hi jodi ki do directions hain.**
