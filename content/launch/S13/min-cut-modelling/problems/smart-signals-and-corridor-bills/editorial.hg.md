## Samasya

**Har signal ke liye timer ya smart chuno, taaki apne kharch aur corridor bills milakar sabse kam hon.**

```text
Input         Output
4 2           21
4 6 3 7
2 3 4 1
4 1 2 3 4
0 9 12 13 8
3 2 3 4
4 8 9 3
```

Chaar smart signals ka kharch 10 hai, aur bills 8 aur 3 tak gir jaate hain. Yaani 21, jo saare timers ke 24 se kam hai.

## Samasya samjho

- Bill sirf smart signals ki ginti par depend karta hai.
- Ek ginti se agli tak ki badhat kabhi nahi badhti, to price list sirf neeche ki taraf mudti hai.
- Kai corridors wale signal ka bhi ek hi type hota hai.

> **Note:** Aakhri slope negative ho sakta hai. Tab wo smart type ko sasta karta hai.

## Hal tak pahuncho

### Example 1: prices 0, 5, 7, 6

Badhat 5, 2 aur -1 hai, to aakhri slope -1 hai aur mod 1 par 3 aur 2 par 3 hain. k = 2 dekho: -1 · 2 + 3 · min(2, 1) + 3 · min(2, 2) = -2 + 3 + 6 = 7. Sahi hai.

**Kyun ye example?** Bill aakhir me girta hai, aur wahi formula phir bhi chalta hai.

### Brute force

Saari 2^100 choices try nahi ho saktin.

### Optimal

Ek helper node lo. Agar wo timer side par hai, to har smart signal w deta hai; smart side par wo ek baar `w · j` deta hai. Cut sasta wala chunta hai, `w · min(k, j)`. Ab har price list ko likho: `g_0`, har smart signal ka aakhri slope, aur har mod ki ek capped line. Aakhri slopes smart kharch me jodo, helpers banao, aur ek minimum cut chalao. Agar smart kharch negative ho jaaye, to pehle dono types me se chhota kharch ghatao.

## Code likho

Input padho, `cheapestSetup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smart-signals-and-corridor-bil-run]]

Time complexity one flow on n + Σz nodes and Σz² edges hai aur extra space O(n + Σz²) hai.

Aam galti: ek ek signal badalna. Bill kai baar tabhi girta hai jab bahut signals saath badlein.

**Ginti par depend karne wala kharch jo sirf neeche mudta hai, capped lines ka sum hai, aur har capped line ek node hai.**
