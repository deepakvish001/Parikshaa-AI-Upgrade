## Samasya

**Aadaton ko round dar round sudhaaro, har baar abhi ki aadaton ki exact keemat se, jab tak kisi jagah par sach mein behtar move na bache.**

```text
Input      Output
1          2
2 2 0.50   1 0
100 0      6.000000 12.000000
0 100
0 100
100 0
2 0
6 1
0 0
```

Jagah 0 se jagah 1 jaane ki keemat 6 hai, rukne ki 4. Is badlaav ke baad kuch bhi aadaton se behtar nahi, isliye round 2 aakhri hai.

## Samasya samjho

- Ek round matlab ek exact evaluation aur saare moves par ek nazar.
- Aakhri round, jisme kuch nahi badalta, bhi gina jaata hai.
- Jo aadat sabse achhe move ke barabar hai, wo rehti hai.

> **Note:** Nayi aadatein kisi bhi jagah par pehle se buri nahi hotin. Aadaton ke set ginti ke hi hain, isliye rounds khatam hone hi hain.

## Hal tak pahuncho

### Example 1: do nukkad

Nukkad X par rukne se 1 milta hai, Y par 3, chalne se 0, gamma 0.5 hai, aur dono aadatein rukne ki hain. Keemat 2 aur 6 hai. X se chalne ka score 0 + 0.5 * 6 = 3 hai, 2 se zyada: badlo. Y se chalne ka score 1 hai, 6 se kam: rakho. Ab X ki keemat 3 hai. X par rukne ka score 1 + 0.5 * 3 = 2.5 hai, isliye round 2 mein kuch nahi badalta.

**Kyun ye example?** Ek jagah badalti hai aur doosri nahi, aur doosra round dikhata hai ki ek nazar aur kyun chahiye.

### Brute force

Saade loops elimination karte hain aur har move ka score nikaalte hain. 120 jagahon par ek elimination Python mein lagbhag do million steps hai, aur jagahon ki ek line ko sau se zyada rounds lag sakte hain.

### Optimal

Aadatein tay hon to V linear equations maanta hai. `P` aur `R` ko aadaton se index karke matrix aur daayin side nikaalo, ek baar solve karo, phir `R + gamma * (P @ V)` mein har move ka score hai. Har row ke maximum ko abhi ki aadat ke score se milao aur sirf margin se zyada faayde wali rows badlo.

## Code likho

Input padho, `improve_habits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds * (S^3 + S^2 A)) hai aur extra space O(S^2 A) hai.

Aam galti: Har baar pehla sabse achha move le lena. Tab barabari bhi badlaav gini jaati hai, aur rounding ka shor do barabar aadaton ko hamesha badalta reh sakta hai.

**Jo aadat hai uski exact keemat nikaalo, phir sirf asli faayde ke liye use badlo.**
