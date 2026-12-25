## Samasya

**Har jodi ke liye batao ki s se t tak bina spot dohraye walk ki parity kya kya ho sakti hai.**

```text
Input   Output
6 7 5   2
1 2     0
2 3     0
3 1     2
3 4     0
4 5
5 6
6 3
1 2
3 5
4 6
1 5
2 2
```

Jodi 1, 5 ko triangle 1-2-3 paar karna padta hai, jahan 1 se 3 ek step me ya do me ja sakte ho, to dono parity hain.

## Samasya samjho

- Walk koi spot dohra nahi sakti, isliye raaste se hat kar wale loops kaam ke nahi.
- `0` matlab sirf even, `1` sirf odd, `2` dono.
- `s = t` wali jodi ka jawab 0 hai.

> **Note:** Odd loop jodi ki madad tabhi karta hai jab uska block s aur t ke beech ho.

## Hal tak pahuncho

### Example 1: raaste ke bagal me latka triangle

Line 1-2-3 aur triangle 3-4-5 lo. 1 se 2 ka jawab 1 hai: triangle tak jaane ke liye 2 paar karke wapas aana padta. 1 se 4 ki walk triangle me 3 par ghusti hai aur 3-4 ya 3-5-4 le sakti hai, to jawab 2.

**Kyun ye example?** Ek hi stage alag jodiyon ko alag jawab deta hai, to poore graph par ek test galat hai.

### Brute force

Har jodi ke liye bina repeat wali har walk try karo. Walks ki ginti exponential hai.

### Optimal

s se t ki walk theek block-cut tree path ke blocks se guzarti hai, har ek me ek cut spot se doosre tak. Bipartite block me do spots ke beech har raaste ki parity ek hi hoti hai. Non-bipartite 2-connected block me dono parity milti hain. To non-bipartite blocks mark karo. DFS tree me barabar depth parity wale do spots ko jodne wala walkway saabit karta hai ki uska block odd hai. `x` tak ki tree edge naya block shuru karti hai jab `low[x] >= tin[parent]` ho. s se t ka tree path raaste ke har block ki koi edge leta hai, to marked edges ke prefix counts aur LCA har jodi ka jawab dete hain. Koi marked na ho to jawab `dep[s] + dep[t]` ki parity hai.

## Code likho

Input padho, `beatKinds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:entry-on-even-or-odd-beat-run]]

Time complexity O((n + m) + q log n) hai aur extra space O(n + m) hai.

Aam galti: sirf bridges par todna, jo ek spot share karne wale do loops ko chipka deta hai.

**Parity ki azaadi un odd blocks me hai jinhe paar karna hi padta hai.**
