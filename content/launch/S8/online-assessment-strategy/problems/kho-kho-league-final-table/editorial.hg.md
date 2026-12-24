## Samasya

**Saare matches padho aur teen ordering rules ke saath league table print karo.**

```text
Input                Output
2                    tigers 3 10
tigers 30 bulls 20   hawks 3 3
hawks 25 bulls 22    bulls 0 -13
```

Tigers ne bulls ko hraya aur hawks ne bhi, to dono ke 3 points hain. Tigers ka difference 10 hai aur hawks ka 3, isliye tigers upar hain.

## Samasya samjho

- Har match do teams ko badalta hai, ek ko nahi.
- Difference negative bhi ho sakta hai.
- Table me wahi team aati hai jo kheli ho.

> **Note:** Online test me aisa sawaal pakke marks hai. Code likhne se pehle tie rules do baar padho.

## Hal tak pahuncho

### Example 1: teen teams aur ek draw

`ab 7 cd 7` lo, phir `ef 9 ab 2`. Draw ke baad `ab` aur `cd` ka 1 point hai. Phir `ef` ke 3 points aur `+7` hain, aur `ab` ka difference `-7` ho jaata hai. Table hai `ef`, `cd`, `ab`.

**Kyun ye example?** Isme ek draw, ek jeet aur barabar points wali do teams hain, to saare rules lagte hain.

### Brute force

Har team ke liye har match dobara padho aur uske numbers jodo. Phir baar baar bachi hui best team chuno. 1000 teams aur 50000 matches me ye 50000000 checks hain, Python me bahut slow.

### Optimal

Naam se uske do totals ka map banao. Har match par dono naam update karo. Aakhir me naamon ki list banao aur ek comparison se ek baar sort karo jo pehle league points, phir difference, phir naam dekhe. 1000 rows ka ek sort bahut sasta hai.

## Code likho

Input padho, `finalTable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kho-kho-league-final-table-run]]

Time complexity O(n + t log t) hai aur extra space O(t) hai.

Aam galti: sort ki direction ulti kar dena. Points aur difference bade se chhote jaate hain, par naam chhote se bade.

**Pehle jama karo, ek baar sort karo, aur tie rules ek hi comparison me likho.**
