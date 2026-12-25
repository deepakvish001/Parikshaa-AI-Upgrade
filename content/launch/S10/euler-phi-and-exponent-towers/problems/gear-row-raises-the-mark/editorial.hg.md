## Samasya

**Har type 2 kaam ke liye gears l se r se guzarne ke baad ka mark batao.**

```text
Input     Output
100 4 4   29
3 2 5 7   64
2 1 2 3   43
2 1 2 2
1 2 9
2 1 4 3
```

Pehle do gears, number 3 aur 2 wale, milkar power 6 lagate hain, to 3 se 29 aur 2 se 64 banta hai. Badlaav ke baad chaaron gears milkar power 945 dete hain.

## Samasya samjho

- Har gear maujooda mark ko apne number ki power deta hai, modulo `m`.
- Type 1 kaam ek gear ko aage ke saare kaamon ke liye badalta hai.
- 0 wala gear har mark ko 1 (modulo `m`) bana deta hai.

> **Note:** Gears ke kram se nateeja nahi badalta, par ek ek karke chalna 25000 kaamon ke liye slow hai.

## Hal tak pahuncho

### Example 1: 10 marks wala dial

Number 2 aur 3 wale do gears lo, aur mark 2 se shuru karo. Pehle se 4, doosre se 4^3 = 64, yaani mark 4. Ek step me 2^6 = 64, wahi mark 4.

**Kyun ye example?** Isse dikhta hai ki gears ki line ek hi power hai, unke numbers ka product.

### Brute force

Range me chalo aur har gear par ek power lo. Sabse bure case me 25000 gears guna 25000 kaam.

### Optimal

Aakhri mark `x^P mod m` hai, jahan `P` gear numbers ka product `l` se `r` tak hai. `P` me hazaaron digits ho sakte hain. Par `P ≥ phi(m)` ho to `x^P ≡ x^(P mod phi(m) + phi(m))`. To har product ko `phi(m)` se chhota ho to waisa hi, warna remainder plus `phi(m)` rakho. Do aisi values ko multiply karke phir cut karne par asli product ki stored value milti hai, zeros ke saath bhi. Isliye point updates wala segment tree chalta hai. Phir ek fast power kaam ka jawab de deta hai.

## Code likho

Input padho, `runGears` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gear-row-raises-the-mark-run]]

Time complexity O(√m + n + q (log n + log m)) hai aur extra space O(n) hai.

Aam galti: sirf modulo `phi(m)` lena. Wo Euler theorem hai, jisme `x` aur `m` coprime hone chahiye.

**Jo bada product sirf exponent ki tarah lagta hai, use chhote form me rakh sakte ho jo phir bhi multiply hota hai.**
