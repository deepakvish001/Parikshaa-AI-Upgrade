## Samasya

**Har round ke do kadam chalao, aur doosra kadam exact hal karo.**

```text
Input                   Output
1                       1.552786405 0.776393202 0.000000000
2 3 1 1.0 1.0 1.0 1.0   23.438157781
0 0 1
10.0 2.0
1.0 1.0 0.0
0.0 -2.0 1.0
```

Pehla kadam (5, 3, 1) deta hai. 1 kaatne ke baad sensor 0 (4, 2) hai, length 4.4721; usme se 3.4721 bachta hai, yaani 0.7764 hissa. Isse (3.1056, 1.5528) banta hai, aur uska aadha 1.5528 aur 0.7764 hai.

## Samasya samjho

- Miss `n` se divide hota hai, isliye uska slope bhi.
- Ek sensor ki readings kahin bhi ho sakti hain, isliye length grouped sum se aati hai.
- Step kaatne mein `a` aur `c` se guna hota hai, aur divisor mein `b` se.

> **Note:** Kone wala hissa exact hal hota hai, isliye zeros asli zeros hain aur us reading ko band kiya ja sakta hai.

## Hal tak pahuncho

### Example 1: do readings wala ek sensor

v = (3, 5), step 1, a = 1, b = 0, c = 1 lo. Kaatne par (2, 4) milta hai, length 4.4721. Sensor usme se 3.4721 / 4.4721 = 0.7764 rakhta hai: (1.5528, 3.1056). Ulte kram mein (1.4855, 3.1425) aata hai, jo sabse neeche wala point nahi hai.

**Kyun ye example?** Isse dikhta hai ki dono cuts ka kram matlab rakhta hai.

### Brute force

Har sensor ki nayi length ka andaza lagao aur range ko 100 baar aadha karo, baaki kaam seedhe loops se. 300 rows, 200 readings aur 1000 rounds par sirf loops hi 120 million steps lete hain.

### Optimal

Ek sensor ki jo entries 0 nahi hain, unke liye slope 0 rakho. Entry ye maanti hai: `z * (1 + step * b + step * c / length) = v - step * a * sign(z)`. Daayin taraf kati hui entry hai, isliye z kati hui row ki disha mein hai. Dono taraf ki length lo to `length * (1 + step * b) = cut length - step * c` milta hai. Daayin taraf positive na ho to sensor 0 hai. Isse teen kaam apne kram mein milte hain: kaato, chhota karo, divide karo.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · n · d) hai aur extra space O(n + d) hai.

Aam galti: Slope mein `a * sign(w)` jod dena. Tab weight 0 ke ek taraf se doosri taraf koodta rehta hai aur kabhi 0 nahi banta.

**Smooth hisse par step lo, phir kone wale hisse ko exact hal karo.**
