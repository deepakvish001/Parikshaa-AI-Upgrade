## Samasya

**Har photo ke bahaav ka exact ant nikaalo, taaze noise ke saath kai chhalaang se sample karo, aur naapo ki sasta andaaza ek line par khud se kitna asehmat hai.**

```text
Input                 Output
1                     18.000000
1 1 2 1.0000 1.0000   20.520181
7.0000 2.0000         17.297297
10.0000
15.0000
26.0000
0.0000
0.0000
2.0000
```

Failaav 8 se 4 hota hai, isliye mean se doori 16 ghat kar 8 hoti hai aur ghar 18 hai.

## Samasya samjho

- Ghar mein abhi bhi chhota level $\epsilon$ hai; wo poora saaf nahi.
- Andaaza exact line par jaancha jaata hai, chhalaang ke points par nahi.
- Sabse door wale do andaaze padosi hon, zaroori nahi.

> **Note:** Sachcha ghar batane wala map `worst` mein 0 deta hai. Consistency model ki training isi number ko neeche laati hai.

## Hal tak pahuncho

### Example 1: ek number, variance 9

Mean 0, shuruaat 10 level 4 par. Failaav 9 + 16 ka root hai, yaani 5. Level 0 par wo 3 hota, aur point 6 par pahunchta. Average saaf photo 10 · 9/25 = 3.6 hoti, mean ke bahut paas.

**Kyun ye example?** Isse dikhta hai ki bahaav point ki bheed mein jagah banaye rakhta hai, average nahi.

### Brute force

Har level ke liye matrix square root iteration se nikaalo aur har photo ko akele chalao.

### Optimal

Score $-(S + \sigma^2 I)^{-1}(x - \mu)$ hai. $S$ ke eigenvector par, eigenvalue $\lambda$ ke saath, doori $y$ ye maanti hai: $y' = \sigma y / (\lambda + \sigma^2)$, isliye $y$ hamesha $\sqrt{\lambda + \sigma^2}$ ke anupaat mein hai. Ek eigendecomposition har chhalaang aur line ka har point deta hai. Taaza noise $\sqrt{\sigma_i^2 - \epsilon^2}$ size ka hai.

## Code likho

Input padho, `jump_home` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d^3 + n m d^2 + n m^2 d) hai aur extra space O(n m d) hai.

Aam galti: Average saaf photo par kood jaana. Wo tabhi sahi hai jab chunne ko kuch bacha hi na ho.

**Bahaav bheed ko chhota karta hai; har point usme apni jagah banaye rakhta hai.**
