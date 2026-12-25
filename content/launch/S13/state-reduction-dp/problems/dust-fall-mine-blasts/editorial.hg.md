## Samasya

**Sabse zyada coal wale chambers chuno, taaki koi chuna hua chamber apne upar ke chune hue chamber ki dhool me na ho.**

```text
Input         Output
6             20
1 1 2 2 3
3 4 5 6 3 7
2 0 1 0 0 0
```

Chamber 2 dhool nahi banata, to 2, 4 aur 5 saath me 13 dete hain. Doosri branch me chamber 6 se 7 milta hai, chamber 3 se zyada. Total 20 hai.

## Samasya samjho

- `dust[v]` `v` se neeche ke steps ginta hai; doosri branches ko kabhi nuksaan nahi hota.
- Chune hue chamber ki dhool wala chamber gaya, chahe tum use pehle blast karna chaho.

> **Note:** Upar se dekho to purani baatein uljhi hui hain. Neeche se dekho to sirf sabse upar wale chune hue chamber ki depth kaam ki hai.

## Hal tak pahuncho

### Example 1: chaar chambers ki line

4 chambers ki line lo, coal 6, 5, 4, 3 aur dust 1, 0, 2, 0. Chamber 4 se 3 milta hai. Chamber 3 se max(4, 3) = 4. Chamber 2 ki dhool nahi: 5 + 4 = 9. Chamber 1 sirf chamber 2 ko rokta hai, to 6 + 4 = 10, jo 9 se zyada hai.

**Kyun ye example?** Upar ka blast ek level chhodta hai aur phir uske neeche wale level ka rakha hua total use karta hai.

### Brute force

Neeche jao aur saath rakho ki dhool kitne steps aur giregi. Har chamber ke liye n values, yaani n = 50000 par 2.5 billion states.

### Optimal

`best[v][d]` ko `v` ke neeche ka best total maano jab har chuna hua chamber usse kam se kam `d` steps neeche ho. Branches jud jaati hain. `v` ko chunna cell `dust[v] + 1` use karta hai. List sabse gehri branch jitni lambi hai, isliye wo usi child ki list le leti hai. Har chhoti list ek baar judti hai aur phir kabhi padhi nahi jaati. In sab lists me milakar zyada se zyada `n` cells hain.

## Code likho

Input padho, `bestBlasts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dust-fall-mine-blasts-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sabse gehre child ki list copy karna. Ek lambi line me isme karib n²/2 steps lagte hain.

**State ko depth se index karo aur sabse gehre child ki list seedhe le lo.**
