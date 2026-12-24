## Samasya

**Mehmaanon ko kram me, dono padosi niyamon ke saath, sabse kam kul doori par bithao.**

```text
Input   Output
4 3     2
1 1 2
2 2 3
```

Jodi kursi 1 aur 2 leti hai, kursi 3 khaali rehti hai, aur aakhri mehmaan kursi 4 leta hai. Total 2.

## Samasya samjho

- Mehmaanon ka kram kabhi nahi badalta.
- Same family matlab satee kursiyan; alag family matlab gap.
- Niyam kram ke sirf do padosiyon ko dekhta hai.

> **Note:** Koi family number baad me dobara aaye to wo bas ek aur padosi jodi hai; sirf aas-paas wale matter karte hain.

## Hal tak pahuncho

### Example 1: do anjaan mehmaan jinhe kursi 2 pasand hai

4 kursiyon me pehla kursi 1 aur doosra kursi 3 le, total 1 + 1 = 2. Ya pehla kursi 2 aur doosra kursi 4 le, total 0 + 2 = 2. Jawab 2.

**Kyun ye example?** Isse dikhta hai ki pehle mehmaan ki pasand akele tay nahi ho sakti.

### Brute force

n me se m kursiyon ka har set try karo aur niyam check karo. Sets bahut tezi se badhte hain.

### Optimal

Mehmaan j ko bithate waqt sirf mehmaan j − 1 ki kursi matter karti hai. Kursi ke hisaab se best totals ki row rakho. Mehmaan j same family ka ho to kursi c ki value kursi c − 1 se aati hai. Warna kursi 1 se c − 2 tak ki sabse chhoti value se. c badhne par wo minimum har baar ek nayi kursi se update hota hai. Kursi c ki doori jodo.

## Code likho

Input padho, `seatGuests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:families-along-one-long-row-run]]

Time complexity O(n · m) hai aur extra space O(n) hai.

Aam galti: har mehmaan ko greedy tareeke se sabse paas wali khaali kursi dena. Baad wale mehmaan ant me ya kataar ke bahar dhakel diye jaate hain.

**Jab chunav badhte prefix ke minimum par tika ho, to wo minimum saath lekar chalo.**
