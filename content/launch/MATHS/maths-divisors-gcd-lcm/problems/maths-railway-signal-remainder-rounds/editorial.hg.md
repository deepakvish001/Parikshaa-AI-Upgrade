## Samasya

**Har jode par remainder test chalao aur sabse zyada round wala sabse pehla joda batao.**

```text
Input    Output
3        2 5
18 12
13 8
100 10
```

Joda (13, 8) se (8, 5), (5, 3), (3, 2), (2, 1) aur (1, 0) banta hai, yaani 5 round. Joda (18, 12) ko 2 aur (100, 10) ko 1 round lagta hai.

## Samasya samjho

- Ek round bade number ko ek remainder se badalta hai.
- Jode ke andar ka order uske round nahi badalta.
- Barabari me pehle aaya joda jeetta hai.

> **Note:** Aakhri number jo 0 nahi hai, wahi jode ka greatest common divisor hai, to ye test Euclid ka algorithm hi hai.

## Hal tak pahuncho

### Example 1: chhote number bade se zyada dheeme ho sakte hain

(1000, 10) aur (8, 5) lo. Pehla 1 round me khatam, kyunki 1000 se 0 bachta hai. Doosra (5, 3), (3, 2), (2, 1), (1, 0) jaata hai: 4 round. To jawab joda 2 hai.

**Kyun ye example?** Isse dikhta hai ki sirf number ka size round tay nahi karta; quotient karte hain.

### Brute force

Har remainder baar baar ghata kar nikaalo. 10^12 aur 1 ke liye ye 10^12 subtraction hain.

### Optimal

Bada number pehle rakho, phir jab tak `y` 0 na ho, `(x, y)` ko `(y, x % y)` banao aur round gino. Remainder `x % y` hamesha `x` ke aadhe se chhota hota hai, to do round me dono number kam se kam aadhe. Sabse dheema case do padosi Fibonacci numbers hain (1, 1, 2, 3, 5, 8, ...), jahan har quotient 1 hai, aur wo bhi yahan 60 round se kam rehta hai. To 20000 jode karib das lakh steps lete hain. Best joda rakho aur use tabhi badlo jab round strictly zyada ho.

## Code likho

Input padho, `slowestPair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-railway-signal-remainder-run]]

Time complexity O(t log M), M is the largest number hai aur extra space O(t) hai.

Aam galti: bada number pehle na rakhna. Tab pehla step sirf dono ko badalta hai, aur use ginne se ek round zyada aata hai.

**Remainder bade number ko aadha kar deta hai, isliye Euclid ko bahut kam round chahiye.**
