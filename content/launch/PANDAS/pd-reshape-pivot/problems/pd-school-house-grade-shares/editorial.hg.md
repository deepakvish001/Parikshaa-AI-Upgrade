## Samasya

**Har house ke liye har grade wale students ka percent kaise dikhate hain?**

```text
Input   Output
1       1
4 2     jal 25.0 75.0
A B
jal B
jal A
jal B
jal B
```

Chaaron students `jal` mein hain, isliye share 4 mein se 1 aur 4 mein se 3 hain.

## Samasya samjho

- Rows houses hain aur columns scale ke grades.
- Har row sirf us house ke size se divide hoti hai.

> **Note:** columns aur unka order scale tay karta hai, un grades ke liye bhi jo kisi ko nahi mile.

## Hal tak pahuncho

### Example 1: bade house ke paas chhota house

House `agni` mein ek student hai, grade B. House `jal` mein teen hain, sab grade A. Counts agni 0 aur 1, jal 3 aur 0 hain. Row totals 1 aur 3 se divide karne par agni 0 aur 100, jal 100 aur 0. Saare 4 students se divide karne par 0 aur 25, 75 aur 0 aata, jo kisi aur sawaal ka jawab hai.

**Kyun ye example?** alag size ke houses ho to normalise ke teenon tareeke alag numbers dete hain.

### Brute force

Har house aur har house-grade jode ke students gino, phir ek ko doosre se divide karo. Chhota hai, par pandas ginti aur bhaag ek call mein karta hai.

### Optimal

`pd.crosstab(house, grade)` har jode ko ginta hai aur counts table mein rakhta hai, jahan jodaa nahi wahan 0. `normalize="index"` har row ko uske sum se divide karta hai. `reindex(columns=scale, fill_value=0)` na mile grades jodta hai aur scale ka order rakhta hai, aur 100 se guna percent banata hai.

## Code likho

Input padho, `grade_shares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + h g) hai aur extra space O(n + h g) hai.

Aam galti: `normalize=True` use karna, jo poore school se divide karta hai.

**Normalise ka tareeka chunne se pehle bolo ki 100 percent kya hai.**
