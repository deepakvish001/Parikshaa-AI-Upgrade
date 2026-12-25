## Samasya

**Gino ki board a se b tak ginte hue kitne bars switch karta hai.**

```text
Input   Output
18 21   12
```

18 se 21 tak aakhri digit 1, 2 aur 4 clicks leta hai, aur pehla digit ek baar 5.

## Samasya samjho

- Har jagah apne aap click karti hai.
- Band jagah par koi bar nahi jalta, dikhaye gaye 0 ki tarah nahi.
- Jawab karib 3·10^15 tak jaata hai, isliye 64 bits lo.

> **Note:** Units ki jagah kabhi band nahi hoti, count 0 par bhi nahi.

## Hal tak pahuncho

### Example 1: 98 se 101 tak

98 se 99 me 8 se 9, 1 click. 99 se 100 me dono 9 se 0, har ek 2 clicks, aur ek naya 1 jalta hai, 2 clicks: kul 6. 100 se 101 me 0 se 1, 4 clicks. Total 11.

**Kyun ye example?** Isse band jagah ka jalna aur do jagahon ka ek saath palatna dikhta hai.

### Brute force

Har number banao aur compare karo: 10^15 tak numbers, bahut slow.

### Optimal

`f(m)` maano 0 se m tak ke clicks; jawab `f(b) − f(a)` hai. p value wali jagah har p votes par badalti hai, yaani `m // p` baar. Badlaav ka kharcha circle me 4, 5, 2, 3, 3, 1, 5, 4, 1, 2 hai, ek round 30. Poore rounds aur bacha hua jodo. p 1 se bada ho to pehla badlaav band se shuru hota hai aur 4 ki jagah 2 leta hai.

## Code likho

Input padho, `boardClicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:relay-clicks-on-vote-board-run]]

Time complexity O(log b) hai aur extra space O(1) hai.

Aam galti: band ko 0 maanna, ya har round me 2 ghatana. Ye har jagah par sirf ek baar hota hai.

**Badlaav jagah dar jagah gino, aur pehli baar ko alag sambhalo.**
