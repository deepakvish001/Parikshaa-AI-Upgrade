## Samasya

**Har cable pair ke parallelogram ka squared area jodo, modulo 10^9 + 7.**

```text
Input   Output
4       7
1 0 0
0 1 0
0 0 1
1 1 0
```

Axes par teen unit cables area 1 ki teen sheets banati hain. Unme se har ek (1,1,0) ke saath 1, 1 aur 2 deti hai, to total 7 hai.

## Samasya samjho

- Pairs unordered hain, aur barabar cables ka area 0 hai.
- Jawab modulo 10^9 + 7 me lena hai.
- Sxx jaisa total 4·10^12 tak jaata hai, to do totals ka product 64 bits me nahi aata.

> **Note:** C++ aur Java me har total pehle reduce karo, aur negative remainder theek karo. JavaScript me BigInt se multiply karo.

## Hal tak pahuncho

### Example 1: do flat cables

(2,0,0), (1,1,0) aur (0,3,0) lo. Sxx = 5, Syy = 10, Sxy = 1, aur z wale totals 0. To total 5·10 − 1 = 49. Pairs se: 4 + 36 + 9 = 49.

**Kyun ye example?** Ek plane se hisaab chhota rehta hai aur dikhta hai ki formula pairs se milta hai.

### Brute force

Har pair ka cross product nikalo. 40000 cables par ye 800 million pairs hain.

### Optimal

a × b ka z part x_a·y_b − y_a·x_b hai. Uska square x_a²y_b² + y_a²x_b² − 2·(x_a y_a)(x_b y_b). Saare ordered pairs par jodo: pehle do terms Sxx·Syy dete hain aur aakhri −2·Sxy². a = b wala pair zero deta hai, aur har pair do baar gina gaya, to i < j par jod Sxx·Syy − Sxy² hai. Cross product ke x aur y parts ke liye y-z aur z-x planes par yahi chalta hai. Chhe totals, ek pass.

## Code likho

Input padho, `sheetTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-sheets-between-hospital-run]]

Time complexity O(n) hai aur extra space O(1) extra hai.

Aam galti: do totals ko reduce kiye bina 64 bits me multiply karna.

**Square karo, kholo, aur pairs totals ke product ban jaate hain.**
