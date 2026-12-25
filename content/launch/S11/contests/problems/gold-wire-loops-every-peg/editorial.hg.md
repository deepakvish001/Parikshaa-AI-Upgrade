## Samasya

**Sabse saste taar ke tukde chuno taaki har peg par theek do hon.**

```text
Input     Output
2 4       12
....
....
1 9 1
1 9 1
2 2 2 2
```

Do chaar-peg wale squares sirf saste tukde lagate hain, 6-6 ke. Lamba loop 9 wale do tukde leta.

## Samasya samjho

- Peg sirf seedhe padosi se judta hai.
- Har tukda zyada se zyada ek baar lagta hai.
- Loops apne aap bante hain: har peg par do tukde hon to taar band loops me bant jaata hai.

> **Note:** Pehle saste tukde lene se koi peg bina saathi ke reh sakta hai, isliye faisle badalne ki chhoot chahiye.

## Hal tak pahuncho

### Example 1: do by teen ka board

Chhe ke chhe pegs hon to ek hi loop bahar se ghoomta hai, kyunki do alag squares ke liye aath pegs chahiye. Uska daam bahar ke chhe tukdon ka jod hai.

**Kyun ye example?** Isse dikhta hai ki kabhi sirf ginti se shape tay ho jaati hai.

### Brute force

Tukdon ka har set try karo. 20 by 20 board par 760 possible tukde hain, to ye bekaar hai.

### Optimal

Cells ko chessboard ki tarah rango. Har tukda ek dark peg aur ek light peg jodta hai. Source se har dark peg ko capacity 2 ka edge do, har dark peg se padosi light peg ko capacity 1 aur daam jitni cost ka edge, aur har light peg se sink ko capacity 2 ka. Poora flow har dark peg ko do tukde deta hai. Har light peg ko do tabhi milte hain jab dono rang barabar hon, isliye pehle wahi check karo. Ek-ek unit sabse saste raaste se bhejo, potentials ke saath taaki Dijkstra chale. Reverse edges purana faisla palatne dete hain. Flow bharne se pehle sink na mile to -1 print karo.

## Code likho

Input padho, `cheapestWire` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gold-wire-loops-every-peg-run]]

Time complexity O(P · E log V), P = number of pegs hai aur extra space O(R · C) hai.

Aam galti: ek tukde ko 2 units dena, jisse do peg ka loop banta hai, ya rang ki ginti chhod dena.

**Bipartite graph me har cell par theek do, yaani flow.**
