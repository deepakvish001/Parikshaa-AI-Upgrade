## Samasya

**Kai right sides ke liye, thode rounds ke baad pahunch ka sabse achha vector nikalo, badi square table ko kabhi store kiye bina.**

```text
Input             Output
1                 0.333333333 0.000000000 0.333333333
2 2 3 1 0.001 1   0.000000000 0.000000000 0.000000000
1 0               0.400000000 0.200000000 0.447213595
1 2
1 0
0 0
2 1
```

Ek round sirf $b$ ke multiples deta hai. Sabse achha multiple $b^\top b / b^\top M b$ hai, jo pehli jagah ke liye 1 / 3 aur teesri ke liye 0.2 hai.

## Samasya samjho

- Bacha hua hissa $b - M w$ hi $w$ par $f$ ki neeche jaane wali direction hai.
- Goal usi jagah ke apne $b$ ki lambai se naapa jaata hai.
- $b = 0$ wali jagah $j = 0$ par hi goal paar kar leti hai, isliye 0 ko 0 se kabhi divide nahi karti.

> **Note:** Sirf bache hue hisse ki taraf chalna theek lagta hai, par har step pehle ke steps ka kuch hissa bigaad deta hai. Do rounds ke baad hi wo pahunch ke sabse achhe se peeche hai.

## Hal tak pahuncho

### Example 1: do gauges, do rounds

Maan lo $M$ diagonal hai, 1 aur 3 ke saath, aur $b = (1, 1)$. Round 1: step 2 / 4 = 0.5, $w = (0.5, 0.5)$, bacha hua (0.5, -0.5). Uska square sum 2 ke saamne 0.5 hai, isliye agli direction (0.5, -0.5) + 0.25 (1, 1) = (0.75, -0.25) hai. Step 0.5 / 0.75 = 2 / 3 hai aur $w = (1, 1/3)$, jo exact hai.

**Kyun ye example?** Do unknowns, do rounds, aur doosri direction bacha hua hissa nahi hai.

### Brute force

Saare allowed vectors rakho, unhe perpendicular banao aur har round mein ek chhota system solve karo. Ye sahi hai, par har round aur har jagah ke liye ek lamba vector store karta hai.

### Optimal

Agar har direction $p$ saari purani directions $q$ ke liye $p^\top M q = 0$ rakhe, to purani step length kabhi nahi badalni padti. Bacha hua hissa pehle ke sab hisson se perpendicular hai hi, isliye sirf aakhri direction ko ek number se theek karna hota hai. Har round ka kharch `X @ P` aur us par `X.T @` hai. Saare chalte columns ek saath karo, har column ka ek number.

## Code likho

Input padho, `best_in_reach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds * n * d * k) hai aur extra space O(n * d + d * k) hai.

Aam galti: Jagahon ki poori table ke liye ek hi step length. Har column apna alag sawaal hai aur use apna step chahiye.

**Matrix se solve karne ke liye bas use guna kar paana kaafi hai.**
