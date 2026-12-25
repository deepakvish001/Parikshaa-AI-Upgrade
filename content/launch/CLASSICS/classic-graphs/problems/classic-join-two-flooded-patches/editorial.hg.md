## Samasya

**Kam se kam kitne paani wale cells bharne honge ki dono hisse jud jayen.**

```text
Input   Output
3 3     3
L..
...
..L
```

Kone 2 rows aur 2 columns door hain. Unke beech side steps ka raasta 4 steps ka hai, yaani andar 3 paani wale cells.

## Samasya samjho

- Hissa `L` cells ka wo group hai jo sides se juda hai.
- Bhare hue cells ko ek hisse se doosre tak side padosiyon ki chain banani hai.
- Jawab kam se kam 1 hai.

> **Note:** Kone ka chhoona kuch nahi jodta, isliye tirchhe hisson ko bhi 1 cell chahiye.

## Hal tak pahuncho

### Example 1: ghumaav wala gap

Rows `LL..`, `....`, `..L.` lo. Baayen hisse se paani ki pehli ring me uske neeche ke do cells aur daayin taraf wala cell aate hain. Doosri ring me beech row ka teesre column wala cell hai, jo doosre hisse ke theek upar hai. To 2 cells kaafi hain.

**Kyun ye example?** Sabse achhi shuruaat hisse ke doosre cell se hai, pehle se nahi.

### Brute force

Dono hisse label karo aur har jodi try karo, dono se ek ek cell. Gap row ka fark plus column ka fark minus 1 hai. 45000 cells ke do hisson se lagbhag 2 billion jodiyan banti hain.

### Optimal

Pehle flood fill se ek poora hissa jama karo. Phir uske saare cells ko distance 0 maano aur paani me ring by ring failo. Saare start cells saath badhte hain, isliye doosre hisse se pehla sampark sabse kam paani wale cells leta hai. Har cell queue me ek baar aata hai.

## Code likho

Input padho, `minFill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-join-two-flooded-patch-run]]

Time complexity O(n·m) hai aur extra space O(n·m) hai.

Aam galti: doosri search sirf hisse ke ek cell se shuru karna, ya har cell ke liye dobara chalana. Sabko ek saath daalo.

**Do groups ke beech ki doori ek hi search hai jo poore group se shuru hoti hai.**
