## Samasya

**Har akshar ke liye expected finish time nikaalo agar sirf wahi akshar hamesha sahi type ho.**

```text
Input      Output
3          9 6 7
50 50 50
```

Har jagah 50 chance ho to akshar 2, 4 aur 6 minute lete hain. Beech wale ki practice se 2, 1, 3.

## Samasya samjho

- Akshar `i` par galti se sheet par `i − 2` akshar bachte hain.
- Pehle akshar par galti sirf ek minute leti hai.
- Practice ek baar me ek position ka chance `100` karti hai.

> **Note:** Akshar j badalne se j aur uske baad ke har akshar ka time badalta hai.

## Hal tak pahuncho

### Example 1: 50 percent wale do akshar

Pehla akshar average 2 minute leta hai. Doosre me aadhe attempts fail hote hain aur sheet khaali ho jaati hai. To t = 1 + 0.5·(2 + t), yaani t = 4. Line 6 minute leti hai.

**Kyun ye example?** Isse dikhta hai ki galti purana time baad wale time me wapas le aati hai.

### Brute force

Har j ke liye equations dobara solve karo. Har j par seedha dobara ginna bhi n² = 6.4 billion steps hai.

### Optimal

i−1 akshar se hum 1 minute dete hain. Fail hone par wapas aane ko t[i−1] aur phir t[i] dobara. To t[i] = (1 + (1−p)·t[i−1]) / p, jo u + v·x jaisa function hai. Peeche se A aur B rakho jahan "i se aage ke saare aksharon ka time = A + B·x" ho. Agla kadam A' = A + (1+B)·u aur B' = (1+B)·v hai. Position j ka jawab: j se pehle ka jod, plus 1, plus baad walon ka A + B·1.

## Code likho

Input padho, `timesWithPractice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-backspace-one-perfect-k-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: total me se t[j] ghata kar 1 jodna. Baad wale akshar bhi t[j] par tike hain.

**Jab har step pichhle me linear ho, to poori tail ek hi linear function hai.**
