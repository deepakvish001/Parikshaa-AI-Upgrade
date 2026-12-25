## Samasya

**Digit string ke wo stretches gino jinka number k se divisible ho.**

```text
Input   Output
2512    3
4
```

2512 me 12, 512 aur 2512, 4 se divisible hain, to jawab 3.

## Samasya samjho

- Stretch lagataar digits hai, number ki tarah padha hua.
- Aage zeros chalte hain.
- Ginti lagbhag 5 billion tak ho sakti hai, to 64 bit lo.

> **Note:** 2^a · 5^b se divisibility sirf aakhri max(a, b) digits par depend karti hai.

## Hal tak pahuncho

### Example 1: 2 se divisible stretches

34 me k = 2 par stretches 3, 4 aur 34 hain. Sirf 4 aur 34 even hain, to jawab 2.

**Kyun ye example?** k = 2 par sirf aakhri digit matter karta hai, yahi chhoti tail ka idea hai.

### Brute force

Har start se badhao aur remainder rakho. 100000 digits me ye 5 billion steps hain.

### Optimal

`k = t · m` todo, `t` me 2 aur 5 wale factors. `c` bada exponent hai; `t`, `10^c` ko divide karta hai. Kam se kam `c` digits wala stretch `t` se tabhi divisible hai jab uske aakhri `c` digits hon. `m` se tabhi jab stretch ke pehle aur baad wale dono endings ke remainders barabar hon, kyunki modulo `m` me 10 cancel ho jaata hai. Right end chalao, har allowed left end map me daalo aur tail test pass hone par count jodo. 30 se kam chhoti lengths seedhe dekho.

## Code likho

Input padho, `countStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-digit-roll-stretches-div-run]]

Time complexity O(n · c), c ≤ 29 hai aur extra space O(n) hai.

Aam galti: ending remainders ko `k` ke modulo milana; jab `k` aur 10 me common factor ho to 10 cancel nahi hota.

**Divisor ko todo: ek hissa tail test, doosra remainder ginti.**
