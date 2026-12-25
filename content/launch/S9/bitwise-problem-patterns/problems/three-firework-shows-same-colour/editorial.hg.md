## Samasya

**Row ko barabar XOR wale teen blocks me kaatne ke tareeke gino, beech wale block me kam se kam k rocket.**

```text
Input       Output
5 2         1
6 2 4 5 3
```

Paanchon codes ka XOR 6 hai. Pehla block [6] hi ho sakta hai, aur doosra wahan khatam ho jahan prefix XOR 0 ho, yani teesre rocket ke baad. To ek tareeka hai.

## Samasya samjho

- Block ka colour us ke codes ka XOR hai.
- Teen barabar colours `c` ka total `c ^ c ^ c = c` hai, to `c` total hi hai.
- Beech wale block me `k` rocket chahiye; baaki do me ek ek.

> **Note:** Block ka XOR do prefix values ka XOR hai, isliye cuts ko sirf prefixes se matlab hai.

## Hal tak pahuncho

### Example 1: total zero wali row

k = 1 ke saath 0, 0, 0, 0 lo. Total 0 hai aur har rocket ke baad prefix 0 hai. Do cuts teen gaps me se koi bhi do ho sakte hain, to 3 tareeke. k = 2 ho to sirf ek tareeka bachta hai, pehla aur teesra gap.

**Kyun ye example?** Total zero ho to bahut cuts kaam karte hain, aur limit k unme se kuch hata deti hai.

### Brute force

Cuts ka har joda try karo aur blocks XOR karo. 80000 rockets me kareeb 3 billion jode hain, bahut slow.

### Optimal

`T` row ka XOR aur `P` prefix XOR maano. Har block ka XOR `T` hai, to pehle cut `i` par `P[i] = T` aur doosre cut `j` par `P[j] = T ^ T = 0` chahiye, `j − i ≥ k` aur `j < n` ke saath. `j` ko left se right chalao. Jab `k` jagah peeche ka prefix `T` ho, to ek counter badhta hai. Jab `P[j] = 0` ho, counter jodo.

## Code likho

Input padho, `countShows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-firework-shows-same-colo-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `j` ko `n` tak jaane dena, jisse aakhri show khaali reh jaata hai, ya jawab ko 32 bits me rakhna.

**Barabar XOR wale parts, cuts par tay prefix values ban jaate hain.**
