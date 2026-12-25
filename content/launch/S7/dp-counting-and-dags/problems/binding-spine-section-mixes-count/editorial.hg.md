## Samasya

**Unlimited sections se motaai w banane ke tareeke gino, jahan order se farak nahi.**

```text
Input   Output
6 2     2
2 3
```

2 aur 3 mm ke sections se motaai 6 banti hai: 2 wale teen, ya 3 wale do. To jawab 2 hai.

## Samasya samjho

- Mix sirf ye hai ki har kism ke kitne sections hain.
- Har kism zero baar ya kai baar lag sakti hai.
- Saari motaaiyan alag hain, to do kismein ek jaisi nahi.

> **Note:** Khatra double count ka hai. Wahi sections doosre order me silo to bhi mix ek hi hai.

## Hal tak pahuncho

### Example 1: do patli kismein

Motaai 4 lo, kismein 1 aur 2. Sirf kism 1 se har motaai ka 1 mix hai. Kism 2 jodne par motaai 2 ke 2 mix, motaai 3 ke 2, aur motaai 4 ke 3 hote hain: 1111, 112 aur 22.

**Kyun ye example?** Ye itna chhota hai ki saare mix haath se likh sakte ho, aur 112 wo mix hai jise teen order me sil sakte hain.

### Brute force

Kism 1 ki ginti chuno, phir kism 2 ki, aur aise hi, aur wo choices rakho jinka jod w ho. 100 patli kismon me choices ki ginti behisaab badi hai.

### Optimal

`dp[x]` ab tak li gayi kismon se motaai `x` ke mix gine. Motaai `s` wali nayi kism mix ko do hisson me baant-ti hai: jinme wo nahi, jo `dp[x]` me pehle se hain, aur jinme kam se kam ek hai, jo `dp[x - s]` me ek section jodne se bante hain. `x` ko upar ki taraf le jao taaki `dp[x - s]` me nayi kism pehle se ho sake. Har baar remainder lo.

## Code likho

Input padho, `countMixes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:binding-spine-section-mixes-co-run]]

Time complexity O(n · w) hai aur extra space O(w) hai.

Aam galti: motaai wala loop bahar rakhna. Tab silne ke order ginte ho, mix nahi.

**Kismon ka order fix karo, to har mix exactly ek hi tareeke se banta hai.**
