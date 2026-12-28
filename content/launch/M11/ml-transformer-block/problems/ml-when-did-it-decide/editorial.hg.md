## Samasya

**Transformer ka jawab har block ke baad padho, pata karo ki wo hamesha ke liye kahan tay hua, aur final badhat ko blocks mein baanto.**

```text
Input     Output
1         2
2 1 2 3   0.821408 0.154286 0.821408
2 0       0.999995 -1.499993 1.499993 1.000000
0 1
3 1
1 1
0.5 0
1 0
0 1
-1 -1
```

Padhaiyan 0, 1, 0 hain, isliye jawab desk 2 ke baad hi tay hota hai. Hisse 1, -1.5, 1.5 aur 1 judkar final gap 2 bante hain.

## Samasya samjho

- `R[j]` mein jod hain, akeli jodi hui rows nahi; desk ne jo row jodi wo `R[j] - R[j - 1]` hai.
- Faisla ant se peeche dekhta hai, isliye shuru ki tukke wali sahi padhai nahi gini jaati.
- Hisson ke sign hote hain: koi desk final jawab ke khilaaf bhi kaam kar sakti hai.

> **Note:** Hisse theek isliye baithte hain kyunki scale jama hua hai. Warna ek desk hatane se baaki sab ka scale bhi badal jaata.

## Hal tak pahuncho

### Example 1: chaar padhaiyan

Maan lo padhaiyan 5, 2, 5, 5 hain. Final jawab 5 hai. Row 0 sahi hai par row 1 nahi, isliye faisla 2 par hai. Gap 1.5 ho aur hisse 0.4, -0.6 aur 1.2 dein, to shift ko 0.5 dena hi hoga.

**Kyun ye example?** Isme mann badalna dikhta hai aur ek muft ki jaanch bhi: jod.

### Brute force

Har jagah aur har desk ko akele lo, saare jawabon par seedhe loops ke saath. 13 tables, 60 jagah, 1,000 jawab aur 48 numbers par ye 37 million products hain.

### Optimal

Saari tables ek matrix product mein padho. Har padhai ko aakhri se milao; aakhri farq, plus ek, wahi desk hai. Final row `R[0]` plus padosi tables ke farq hai, aur mean ghatana jod ko nahi todta. Har hisse ko final scale se divide karo, `g` se guna karo, aur `U[A] - U[B]` ke saath uska product lo. Shift usi disha ke saath `b` ka product jodta hai.

## Code likho

Input padho, `when_decided` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L n V d) hai aur extra space O(L n V) hai.

Aam galti: Har hisse ko uski apni table ke scale se divide karna. Akela hissa theek dikhta hai, par sabka jod gap nahi banta.

**Jahan sirf jod aur ek fixed scale bache, wahan har hisse ka bill theek ban sakta hai.**
