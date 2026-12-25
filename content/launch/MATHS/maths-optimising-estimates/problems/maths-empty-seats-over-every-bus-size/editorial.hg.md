## Samasya

**`a` se `b` tak har bus size ki khaali seats jodo.**

```text
Input     Output
10 1 12   27
```

10 bachchon ke liye size 1 se 12 me 0, 0, 2, 2, 0, 2, 4, 6, 8, 0, 1 aur 2 seats khaali rehti hain. Total 27 hai.

## Samasya samjho

- Size `k` par school `ceil(n/k)` buses leta hai.
- Khaali seats `ceil(n/k) · k − n` hain, jo 0 se `k − 1` tak ka number hai.
- `n` se bade size par ek hi bus lagti hai aur `k − n` seats khaali rehti hain.

> **Note:** Range me ek billion sizes ho sakte hain, to har size par ek step bahut slow hai. Total 10^18 se chhota hai aur 64-bit integer me aa jaata hai.

## Hal tak pahuncho

### Example 1: beech ka ek block

20 bachche lo aur size 7, 8 aur 9 dekho. Teeno ko 3 buses lagti hain. Khaali seats 1, 4 aur 7 hain. Ye 3 se badhti hain, jo buses ki ginti hai. Sum (1 + 7) · 3 / 2 = 12 hai.

**Kyun ye example?** Isme poora idea dikhta hai: block ke andar values ek seedhi line me hain, to sirf dono sire chahiye.

### Brute force

`a` se `b` tak har size try karo, buses gino aur khaali seats jodo. `b` 10^9 ke paas ho to ek billion steps lagte hain.

### Optimal

`m = n − 1` lo. Tab `ceil(n/k)` barabar `m // k + 1` hai. Agar `q = m // k` 0 se bada hai, to yahi `q` size `m // q` tak chalta hai; `q` 0 ho to `b` tak. End ko `b` par kaato. Block me pehli value `(q+1)·k − n` aur aakhri `(q+1)·end − n` hai. (pehla + aakhri) · count / 2 jodo aur `end + 1` par kood jao. `sqrt(n)` tak ke sizes zyada se zyada `sqrt(n)` blocks banate hain, aur bade sizes ka quotient `sqrt(n)` se chhota hai, to karib `2·sqrt(n)` blocks hain.

## Code likho

Input padho, `emptySeats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-empty-seats-over-every-b-run]]

Time complexity O(sqrt(n)) hai aur extra space O(1) hai.

Aam galti: `n // k + 1` buses lena, ya aakhri block ko `b` ke aage jaane dena.

**Jab quotient repeat hota hai, to ek ek number par nahi, barabar quotient wale blocks par kaam karo.**
