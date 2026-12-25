## Samasya

**Sabse zyada points wale wo orders chuno jo sab minute `T` tak sign ho jaayein.**

```text
Input   Output
4 8     11
4 1 5
1 4 6
3 3 4
2 6 2
```

`a = 1` wala order pehle jaata hai, aur `b = 1` wala aakhir me. Dono minute 6 par khatam hote hain, aur koi teen orders minute 8 tak khatam nahi hote.

## Samasya samjho

- Ek hi order ki typing signing se pehle honi chahiye.
- Clerk aur judge alag orders par ek saath kaam kar sakte hain.
- Set aur kaam ka kram dono tum chunte ho.

> **Note:** Jab clerk type kar raha ho to judge khaali baith sakta hai. Ye khaali time kram par depend karta hai.

## Hal tak pahuncho

### Example 1: do orders jo sirf ek kram me fit hote hain

`(a, b)` = (5, 2) aur (2, 5) lo, `T = 9`. Kram (2, 5) phir (5, 2) me clerk 2 aur 7 par khatam karta hai, judge 7 aur 9 par. Fit hota hai. Ulte kram me judge 7 aur phir 12 par khatam karta hai, to fit nahi hota.

**Kyun ye example?** Wahi set sirf kram ki wajah se fit ya fail hota hai.

### Brute force

Har set ka har kram try karo. 100 orders par kramon ki ginti kisi bhi computer ke bas se bahar hai.

### Optimal

Pehle chune hue set ka kram tay karo. Do padosi orders ko swap karne se rule milta hai: `a < b` wale pehle, `a` badhte kram me, aur baaki `b` ghatte kram me. Rule is par depend nahi karta ki aur kaunse orders chune gaye, to saare orders ek baar sort karo. Ab isi kram me lo ya chhodo. State hai minute `c` jab clerk free hai aur minute `j` jab judge free hai. Order lene par `c + a` aur `max(j, c + a) + b` milta hai, aur doosra `T` se zyada na ho. Har state ke best points rakho.

## Code likho

Input padho, `bestValue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clerk-types-judge-signs-before-run]]

Time complexity O(n · T^2) hai aur extra space O(T^2) hai.

Aam galti: sirf clerk ka total time rakhna. Same typing time wale do sets judge ko bahut alag minute par free kar sakte hain.

**Pehle wo ek kram dhoondo jo har set par sahi ho, phir usi me knapsack chalao.**
