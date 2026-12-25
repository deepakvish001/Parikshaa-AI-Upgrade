## Samasya

**Aise hall me token k ki row aur seat batao jiski rows bari bari a aur b students leti hain.**

```text
Input   Output
3       1 2
4 3 2   2 2
4 3 6   3 1
4 3 8
```

4 aur 3 seats wali rows me do rows me 7 students aate hain, aur token 8 teesri row shuru karta hai.

## Samasya samjho

- Odd rows me `a` seats hain aur wo left se bharti hain.
- Even rows me `b` seats hain aur wo right se bharti hain.
- Seat number hamesha left se gina jaata hai.

> **Note:** Token 10^15 tak ho sakta hai, to rows par ek ek karke chalna kabhi khatam nahi hoga.

## Hal tak pahuncho

### Example 1: patli rows

`a = 2`, `b = 3`, `k = 9` lo. Ek row-pair me 5 aate hain. Ek poora pair nikal jaata hai, aur `r = 3`. Ye odd row ki 2 seats ke aage hai, to row 4, aur seat `3 - (3 - 2) = 2`.

**Kyun ye example?** Student even row me aata hai, jahan direction maayne rakhti hai.

### Brute force

Token se har row ki size ghatate jao jab tak fit na ho. Ek seat wali rows me ye 10^15 steps hain.

### Optimal

Har row-pair me `a + b` students aate hain. To `(k - 1) / (a + b)` student se pehle ke poore pairs ginta hai, aur remainder `r` pair ke andar ki jagah hai, 0 se. `r < a` ho to odd row me seat `r + 1` hai. Warna student even row me right se number `r - a` hai, to seat `b - (r - a)` hai.

## Code likho

Input padho, `findSeat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-hall-zigzag-seat-finder-run]]

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: `k - 1` ki jagah `k` ko divide karna, jo har pair ke aakhri student par toot jaata hai.

**Repeat hone wale layout me 0 se gino, phir divide karo.**
