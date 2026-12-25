## Samasya

**Python scoreboard har innings ke baad kya dikhata hai, aur half ko upar round karne wale se kitni baar alag hota hai?**

```text
Input      Output
4          2 0
2 3 25 0   2 0
           10 30
           8 30
           1
```

Totals 2, 5, 30 aur 30 hain. Averages 2, 2.5, 10 aur 7.5 hain. 2.5 ke liye board 2 dikhata hai jabki players 3 kehte hain; 7.5 dono ke liye 8 hai. Yaani ek tarah ka half alag hai aur doosra nahi.

## Samasya samjho

- Exact half ko `round` even padosi par le jaata hai.
- 5 par khatam hone wale totals ke liye `round(total, -1)` bhi yahi rule manta hai.
- Players ka rule har half ko upar bhejta hai, zero ke neeche bhi.

> **Note:** half tabhi alag hota hai jab even padosi neeche wala ho.

## Hal tak pahuncho

### Example 1: lagataar teen half

Averages 4.5, 5.5 aur -0.5 lo. Board 4, 6 aur 0 dikhata hai. Players 5, 6 aur 0 kehte hain. Sirf pehla alag hai, kyunki wahan even padosi neeche hai.

**Kyun ye example?** isse dikhta hai ki aadhe half mel khate hain, isliye players ko bug random lagta hai.

### Brute force

Har innings par shuru se saare scores jodo, whole numbers se divide karo, aur remainder aadhe se zyada ho, ya theek aadha aur quotient odd ho, to upar jao. Sahi hai par sabse bade input par lagbhag 1.8 billion additions karta hai.

### Optimal

Total ko ek innings se agli mein le jao. `round(total / k)` wahi hai jo board karta hai: asli average half ho to float use exact rakhta hai, aur half na ho to in sizes par wo half se itna door hai ki confusion nahi hota. `round(total, -1)` seedha whole number par chalta hai. Players ke liye half ko upar round karna average plus aadhe ka floor hai, aur `(2 * total + k) // (2 * k)` ise bina float ke nikalta hai, zero ke neeche bhi sahi.

## Code likho

Input padho, `scoreboard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye maan lena ki `round` `.5` ko upar bhejta hai, ya `int(x + 0.5)` likhna, jo negative numbers par galat hai.

**Python ka `round` exact half ko even padosi par bhejta hai.**
