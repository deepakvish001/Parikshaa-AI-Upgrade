## Samasya

**Har chamber ko shift do taaki pakane, deewar aur kone ke kharch milkar sabse kam hon.**

```text
Input   Output
2 2     10
1 1
1 1
4 4
4 4
3
3
3 3
1
```

Chess board jaisi shifts me kisi deewar ke dono taraf same shift nahi, aur tirchhe chambers ek jaise hain. Sirf pakane ka kharch bachta hai, 1 + 1 + 4 + 4 = 10.

## Samasya samjho

- Deewar tab charge karti hai jab uske dono chambers same hon.
- Kona har us tirchhe jode ke liye ek baar charge karta hai jo alag ho, yaani do baar tak.
- Har table ka apna size hai.

> **Note:** Deewarein aur kone alag cheez chahte hain, to koi chamber akele tay nahi hota.

## Hal tak pahuncho

### Example 1: do chambers aur ek deewar

Chamber P din me 2 aur raat me 6, chamber Q 3 aur 4, aur unki deewar 5. Dono din 10, dono raat 15, P din aur Q raat 6, P raat aur Q din 9. Sabse achha 6.

**Kyun ye example?** Isse dikhta hai ki deewar kisi chamber se mehengi shift bhi karwa sakti hai.

### Brute force

Saare plans aazmao. 900 chambers ke 2 ki power 900 plans hain.

### Optimal

Source aur sink hisse ke beech ka cut kisi jode se tabhi charge leta hai jab wo alag hon. Deewar same hone par charge karti hai. Grid ko chess board jaisa rango aur source hissa safed khaano par din, par kaale khaano par raat maano. Bagal wale padosi do rangon ke hain, to same hona ab alag hona ban gaya. Tirchhe padosi ek rang ke hain, to unka kuch nahi badla. Har chamber ke pakane ke kharch source aur sink wale edges par, har joda-kharch do-tarfa edge par rakho, aur maximum flow lo.

## Code likho

Input padho, `cheapestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:day-night-firing-shared-walls-run]]

Time complexity O(V^2 · E) at most with Dinic, V = R·C hai aur extra space O(R·C) hai.

Aam galti: joda edges ko ek-tarfa banana, ya chambers ko ek-ek karke sudhaarna.

**Bipartite graph par jab joda same hone par de, to ek taraf ko ulta kar do.**
