## Samasya

**n alag alag koshishon mein theek k aur kam se kam k safaltaon ka chance do.**

```text
Input      Output
1          0.421875 0.683594
4 0.25 3   0.046875 0.050781
1 3 5      0.000000 0.000000
```

4 balls ke paanch chance 81, 108, 54, 12 aur 1 hain, sab 256 ke upar. Theek ek 108/256 hai aur kam se kam teen 12 + 1 = 13 bata 256.

## Samasya samjho

- "Kam se kam k" mein khud k shaamil hai, isliye kam se kam 0 hamesha 1 hai.
- `n` se badi ginti poochi ja sakti hai aur uska jawab 0 hai.
- `p` theek 0 ya 1 ho sakta hai.

> **Note:** Ye binomial distribution hai. Iska mean np aur variance np(1 - p) hai.

## Hal tak pahuncho

### Example 1: do balls

n = 2 aur p = 0.3 lo: ek bhi chhakka nahi 0.49, ek chhakka 2 x 0.3 x 0.7 = 0.42, do chhakke 0.09. Upar se: kam se kam do 0.09, kam se kam ek 0.51, kam se kam zero 1.

**Kyun ye example?** Upar se jodna dikhata hai ki ek hi baar mein har "kam se kam" sawaal ka jawab mil jaata hai.

### Brute force

Balls ek ek karke khelo aur har ginti ka chance badalte jao. Ye har n par sahi hai, par lagbhag n^2 / 2 steps leta hai: ek lambe session ke 12.5 million.

### Optimal

Logs lo. log 1, log 2, ... ka running sum har factorial ka log deta hai, to har chance ka log aam numbers ka chhota sa jod hai. Uska exponential kabhi bahut bada nahi hota. Upar ke sire se ek running sum har ginti ka "kam se kam" deta hai.

## Code likho

Input padho, `six_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: Kram ki bahut badi ginti ko bahut chhoti power se guna karna. Product banne se pehle hi pehla float mein nahi samaata, ya doosra 0 ban jaata hai.

**Logs jodo, exponential sabse aakhir mein lo, aur pakke cases ko alag dekho.**
