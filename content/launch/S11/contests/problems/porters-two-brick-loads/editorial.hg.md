## Samasya

**Eenton ke wo jode wale tareeke gino jinme sabse bhaari joda jitna ho sake halka ho.**

```text
Input              Output
8                  3
10 1 2 9 3 6 4 5
```

Sort karne par weights 1 2 3 4 5 6 9 10 hain, aur limit 11 hai. 10 ke saath sirf 1 chalta hai, phir 9 ke saath sirf 2. 6 wali eent ke teen partner hain, to 3 tareeke.

## Samasya samjho

- Limit sabse chhota possible "sabse bhaari bojh" hai, ye input me nahi diya.
- Barabar weight wali eentein bhi alag eentein hain.
- Joda ka koi order nahi, aur mazdooron ka bhi nahi.

> **Note:** Sabse halki ko sabse bhaari ke saath jodne se limit milti hai, par wo us limit tak pahunchne ka sirf ek tareeka hai.

## Hal tak pahuncho

### Example 1: chaar barabar eentein aur do halki

Weights 1 1 5 5 5 5 lo. Limit 10 hai. Koi eent aadhe se bhaari nahi, to chhe ki chhe aapas me chalti hain. Pehli eent ke 5 partner, phir 3, phir 1: 15 tareeke.

**Kyun ye example?** Isse dikhta hai ki theek aadhi limit wali eentein halki eenton ke saath ginni hain.

### Brute force

Jode banane ka har tareeka likho aur sabse chhote bhaari bojh wale rakho. 100000 eenton ke liye tareekon ki ginti kisi bhi computer ke bas ke bahar hai.

### Optimal

Sort karke limit `T` lo. `T / 2` se bhaari eent ko `T` minus apne weight tak ka partner chahiye. Inhe sabse bhaari se neeche ki taraf lo. Agli eent halki hai, to wo pehle walon ke saare partner le sakti hai. Uske `c - k` vikalp hain, jahan `c` chalne wali eentein aur `k` li ja chuki hain. Bachi eentein `T / 2` tak hain, to koi bhi do chalti hain: `r` eenton ke `(r-1)(r-3)...1` tareeke.

## Code likho

Input padho, `countSplits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porters-two-brick-loads-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar weights ke factorial guna karna, jaise sirf barabar eentein badalne se naya tareeka banta ho.

**Jab allowed partners ke set ek doosre ke andar hon, to sabse nakhre wale ko pehle do aur guna karte jao.**
