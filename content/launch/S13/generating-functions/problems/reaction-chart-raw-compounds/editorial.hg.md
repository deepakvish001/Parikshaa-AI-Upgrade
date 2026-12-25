## Samasya

**Har r ke liye n compounds par bina loop wale wo charts gino jinme theek r compounds me koi arrow nahi aata.**

```text
Input   Output
3 1     15 9 1
```

Teen compounds ke 25 charts me se 1 me arrow nahi, 9 me do raw compounds hain aur 15 me ek.

## Samasya samjho

- Har chart me ek raw compound zaroor hai, kyunki loop mana hai.
- Arrow par c marks hain, to tay direction wali jodi ki q = c + 1 states hain.
- Saare n jawab print hote hain.

> **Note:** Akela compound bhi raw gina jaata hai.

## Hal tak pahuncho

### Example 1: n = 2, c = 3

0 raw chuno: saare 7 charts. 1 chuno: 2 · 4 = 8. 2 chuno: 1. Theek do raw: 1. Theek ek: 8 - 2 · 1 = 6, yaani teen marks ke saath do directions.

**Kyun ye example?** Dikhta hai ki do raw compounds wala chart ek chunne par do baar gina jaata hai.

### Brute force

Raw layer hatao aur agli layer dekho. Isme saare sizes aur saari layers chahiye, karib n³ steps.

### Optimal

i raw compounds par nishaan lagao aur baaki ko azaad chhodo: C(n,i) · q^(i(n-i)) · D(n-i) jodiyan. n ≥ 1 par i ka signed sum 0 hai, kyunki har chart me kam se kam ek raw compound hai. i(n-i) ko C(n,2) - C(i,2) - C(n-i,2) likho. i! · q^C(i,2) se bhaag dene ke baad ye do series ka product hai jo 1 ke barabar hai, to ek inverse saare D deta hai. r ki exact ginti i ≥ r par (-1)^(i-r) · C(i,r) guna nishaan wali ginti ka sum hai, aur ye ek aur convolution hai.

## Code likho

Input padho, `countCharts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reaction-chart-raw-compounds-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: exponent n(n-1)/2 ko prime se reduce karna. Exponents prime minus ek ke modulo chalte hain.

**q^(i(n-i)) jaisi power rukawat nahi hai: use series ke divisor me chhupa do.**
