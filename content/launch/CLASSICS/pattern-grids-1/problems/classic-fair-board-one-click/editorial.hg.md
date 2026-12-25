## Samasya

**Ek tap ke baad ka board dikhao, game ke niyam se cells khol kar.**

```text
Input   Output
3 4     0000
....    0011
....    001*
...*
0 0
```

Cell (0, 0) ke paas koi patakha nahi, to wo 0 dikhata hai aur padosi kholta hai. Phailna doosre 0 cells se aage jaata hai. Patakhe ke paas 1 dikhane wale cells par ruk jaata hai.

## Samasya samjho

- Cell ke chaaron taraf ke saare 8 cells ginte hain, kone bhi.
- Sirf `0` dikhane wala cell aur cells kholta hai.
- Patakhe par tap sirf us ek cell ko `X` banata hai.

> **Note:** `0` wale cell ke aas paas koi patakha nahi, to uske padosi kholne se patakha kabhi nahi khulta.

## Hal tak pahuncho

### Example 1: ek patakhe wali chhoti patti

Ek row `...*.` lo aur pehle cell par tap karo. Wo 0 dikhata hai, to doosra cell khulta hai aur 0 dikhata hai. Isse teesra cell khulta hai, jo patakhe ko chhoota hai aur 1 dikhata hai. Result `001*.` hai, aur aakhri cell band rehta hai.

**Kyun ye example?** Isme phailna number par rukta dikhta hai, aur patakhe ke peeche ka safe cell kabhi nahi milta.

### Brute force

Tap wala cell kholo, phir poora board baar baar scan karo aur khule 0 ko chhoone wala har band cell kholo. Khaali 500 by 500 board par ek kone me tap ho to lagbhag 500 scan lagte hain, har scan 250000 cells ka.

### Optimal

Har cell ko ek hi baar sambhalna hai. Tap wala cell stack par daalo aur listed mark karo. Ek cell nikaalo, uske 8 padosiyon ke patakhe gino aur ginti likho. Ginti 0 ho to har wo padosi jodo jo abhi listed nahi. Number wala cell kuch nahi jodta. Har cell stack me zyada se zyada ek baar aata hai, to kaam `R · C` guna 8 hai.

## Code likho

Input padho, `openCell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fair-board-one-click-run]]

Time complexity O(R · C) hai aur extra space O(R · C) hai.

Aam galti: number wale cell se bhi padosi jodna, ya sirf chaar sides dekhna. Dono se board alag aata hai.

**Sirf zero phailta hai.**
