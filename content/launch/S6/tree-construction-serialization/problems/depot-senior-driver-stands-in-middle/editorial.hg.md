## Samasya

**Reporting chart banao aur har ek ka boss print karo.**

```text
Input         Output
6             3 1 0 5 3 5
9 4 9 2 9 1
```

Jagah 1, 3 aur 5 par 9 saal hain, to jagah 3 poori line ka head hai. Left group jagah 1 aur 2 hai, jiska head jagah 1 hai, aur jagah 2 usko report karta hai.

## Samasya samjho

- Group hamesha padosiyon ka ek block hota hai.
- Head sabse senior hai, aur barabar walon me beech wala, left ki taraf round.
- Head ke dono taraf alag groups bante hain.

> **Note:** Pehla maximum lene wala aam niyam alag chart deta hai, isliye tie ka niyam maayne rakhta hai.

## Hal tak pahuncho

### Example 1: barabar walon ki even ginti

6 2 6 lo. Senior jagah 1 aur 3 hain, to k 2 hai aur number 1 liya, yaani jagah 1. Uske right ka group 2 6 hai, jiska head jagah 3 hai aur wo 1 ko report karta hai. Jagah 2, 3 ko report karta hai. Jawab 0 3 1.

**Kyun ye example?** Do barabar hon to rounding hi poora shape tay karti hai.

### Brute force

Har group me sabse badi value scan karo. Jab saal line me badhte hain to har group lagbhag poori line hota hai, kul lagbhag n squared steps.

### Optimal

Har group ko apna maximum aur us value ki beech wali jagah chahiye. Sparse table maximum turant deti hai. Har value ki jagahein order me rakhi hain, to do binary searches group ke andar wala block dete hain aur uska beech pata chal jaata hai. Groups stack par rakho.

## Code likho

Input padho, `bossSeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:depot-senior-driver-stands-in-run]]

Time complexity O(n log n) hai aur extra space O(n log n) hai.

Aam galti: wo stack wala tarika lagana jo chhoti values pop karta hai aur pehla maximum upar rakhta hai. Wo beech wala nahi chun sakta.

**Root ki choice anokhi ho to use range query se seedha nikaalo.**
