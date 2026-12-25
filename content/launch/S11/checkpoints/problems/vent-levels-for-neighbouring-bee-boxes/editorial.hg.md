## Samasya

**Har box ko 1 se `k` tak level do, padosiyon ka antar `d` ke andar rakho, aur level aur deewar ka kul kharcha sabse kam karo.**

```text
Input     Output
3 2 3 1   7
0 5 9
7 4 6
9 8 0
1 2 2
2 3 1
```

Levels 1, 2 aur 3 dono deewaron ko 1 ke andar rakhte hain. Boxes 0, 4 aur 0 ke hain, aur deewarein 2 aur 1 ki.

## Samasya samjho

- `p[i][j]` kuch bhi ho sakta hai, to akele box ka best level zyada kuch nahi batata.
- Deewar ka kharcha antar ka `w` guna hai, sirf `w` nahi.
- Levels order me hain, aur isi order se problem hal hoti hai.

> **Note:** Deewarein cycles bana sakti hain, to tree wala DP nahi chalta.

## Hal tak pahuncho

### Example 1: do boxes jo alag khinchte hain

Box 1 level 1 par 0 aur level 3 par 9 ka hai. Box 2 ulta hai, aur deewar har level ke 2 leti hai, limit 2. Levels 1 aur 3 par rehna 0 plus 4 ka hai. Level 2 par milna dono ke level-2 daam ka hai. Cut in sabko ek saath tolta hai.

**Kyun ye example?** Isse dikhta hai ki deewar aur level ke kharche saath tolne padte hain.

### Brute force

Saari `k^n` settings try karo. 60 boxes aur 20 levels par ye bahut zyada hain.

### Optimal

Har box ke liye source se sink tak `k` edges ki chain banao, jisme edge `j` ki capacity `p[i][j]` hai. Cut har chain ka ek edge leta hai, wahi box ka level hai. Chain par ulte endless edges doosra cut rokte hain. Deewar ke liye dono chains ki same positions ko dono taraf `w` capacity se jodo: unme se utne hi katte hain jitna levels ka antar hai. Limit ke liye ek box ki position `l + d` se doosre ki position `l` tak endless edge lagao, dono directions me. Dinic se maximum flow nikaalo; wahi minimum cut aur jawab hai.

## Code likho

Input padho, `leastTrouble` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:vent-levels-for-neighbouring-b-run]]

Time complexity O(V² · E) at worst for Dinic, far less in practice, with V = n·k and E = (n + m)·k hai aur extra space O((n + m) · k) hai.

Aam galti: ek-ek box badalte rehna jab tak sudhaar ho. Mazboot deewar se jude do boxes ko shayad saath chalne par hi fayda ho.

**Order wale labels aur antar ke kharche, har item ki ek chain wale minimum cut ban jaate hain.**
