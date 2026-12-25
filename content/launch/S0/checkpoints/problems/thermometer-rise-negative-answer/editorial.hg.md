## Samasya

**Program theek karo taaki wo bataye temperature kitne degree badha.**

```text
Input   Output
22 31   Rise: 9 degrees
```

Subah 22 aur dopahar 31 thi, to rise 31 - 22 = 9 hai.

## Samasya samjho

- `morning` pehle wali reading hai.
- `noon` baad wali reading hai aur kabhi chhoti nahi hoti.
- Line me number ke aas paas `Rise: ` aur ` degrees` likha hai.

> **Note:** Starter ke words pehle se sahi hain. Sirf hisaab galat hai.

## Hal tak pahuncho

### Example 1: sardi ka din

Subah 9 aur dopahar 21 wale din starter 9 - 21 karta hai aur minus number dikhata hai. Sahi hisaab 21 - 9 = 12 hai.

**Kyun ye example?** Output me minus sign batata hai ki dono numbers ulte kram me hain.

### Brute force

Subah ki reading se ek ek degree ginkar dopahar tak ja sakte ho. Chalta hai, par ek subtraction seedha hai.

### Optimal

Rise nayi value me se purani value ghatane par milta hai. To `morning - noon` ki jagah `noon - morning` likho, aur print wali line waise hi rehne do.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thermometer-rise-negative-answ-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: ye sochna ki jodne ki tarah ghatane me bhi kram se farak nahi padta.

**Baad wale me se pehle wala ghatao to rise milta hai.**
