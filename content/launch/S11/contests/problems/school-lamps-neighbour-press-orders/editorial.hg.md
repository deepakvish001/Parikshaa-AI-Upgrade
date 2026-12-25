## Samasya

**Line ko bujhane wale kam se kam presses nikaalo aur gino ki unhe kitne orders me kiya ja sakta hai.**

```text
Input     Output
1010011   3 6
```

Jalte lamps 1, 3, 6 aur 7 hain. Inse blocks 1 se 3 aur 6 se 7 bante hain, kul 3 presses aur 6 orders.

## Samasya samjho

- Press ke liye do me se kam se kam ek lamp jalna chahiye.
- Jalte lamps ki ginti odd ho to zero kabhi nahi hota.
- Sirf sabse chhote tareeke ginne hain.

> **Note:** Alag blocks ke presses alag lamps ko chhoote hain.

## Hal tak pahuncho

### Example 1: teen jodiyon wala ek block

`1001` ki jodiyan (1,2), (2,3), (3,4) hain. Pehla press kisi sire par hi ho sakta hai, maano (1,2). Phir (2,3) ya (3,4) me jalta lamp hai. Kul 2 · 2 · 1 = 4 orders.

**Kyun ye example?** Beech wali jodi ke dono lamps shuru me bujhe hain, to wo pehle nahi ja sakti.

### Brute force

Lines par breadth first search se har press sequence try karo. Lines 2 ki power n tak hain.

### Optimal

Sabse left jalta lamp sirf apni right wali jodi se bujh sakta hai, jo roshni ko agle jalte lamp tak aage dhakelti hai. To jalte lamps order me jodi banate hain aur `L` lambai ka block `L` presses leta hai, har ek ek baar. Block ke andar roshni sirf dono siron par hoti hai, to har press bachi hui sabse left ya right jodi leta hai, yaani `2^(L-1)` orders. Blocks independent hain, to unhe milane ke liye `total! / (L1! · L2! · ...)` se guna karo.

## Code likho

Input padho, `darkPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:school-lamps-neighbour-press-o-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: block ke saare `L!` orders ginna, ya blocks ko milana bhool jaana.

**Pehle wo dhoondo jo majboori hai, phir free choices gino.**
