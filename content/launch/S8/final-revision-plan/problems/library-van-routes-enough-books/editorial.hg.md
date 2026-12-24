## Samasya

**Har sawaal ke liye wo pehla din batao jab branch x ke group me kam se kam need kitabein hon.**

```text
Input     Output
4 3 4     4 9 0 -1
3 5 2 6
1 2 4
3 4 7
2 3 9
1 8
3 10
4 6
2 20
```

Din 4 par branch 2 ka route khulte hi branch 1 ke paas 8 kitabein ho jaati hain. Branch 3 ko 10 chahiye aur din 9 par 16 milti hain.

## Samasya samjho

- Kitabein hilti nahi; group bas apna total share karta hai.
- Route pehle se judi do branches ko bhi jod sakta hai.
- Jawab dene se pehle saare sawaal pata hain.

> **Note:** Total karib 3·10^13 tak jaata hai, to 64-bit numbers chahiye.

## Hal tak pahuncho

### Example 1: beech se pehle khulne wali chain

Kitabein 2, 3, 4, route 2–3 din 1 par aur route 1–2 din 6 par lo. Branch 1 ko 5 chahiye: din 1 par wo 2 ke saath akeli hai. Din 6 par wo 7 wale group se judti hai, total 9, jawab 6.

**Kyun ye example?** Branch 1 ko ek branch nahi, poora group ek saath milta hai.

### Brute force

Har sawaal ke liye routes din dar din dobara chalao. Limits par ye karib 225 million joins hain.

### Optimal

Routes ko din se sort karo aur union-find se groups jodo. Sawaal apni branch ke group ka hota hai aur need ke order wale min-heap me wait karta hai. Group ka total sirf badhta hai. Do groups milen to chhota heap bade me daalo, total jodo, aur jab tak sabse chhoti need poori ho tab tak pop karo; un sawaalon ko aaj ka din milta hai. Har sawaal sirf logarithmic baar hilta hai, aur jo kabhi pop nahi hua wo -1 rehta hai.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-van-routes-enough-book-run]]

Time complexity O((m + q log q) log q + m log n) hai aur extra space O(n + q) hai.

Aam galti: 0 wala jawab bhoolna, ya 32-bit total lena.

**Jab groups sirf badhte hain, to sawaalon ko unke group ke andar wait karne do.**
