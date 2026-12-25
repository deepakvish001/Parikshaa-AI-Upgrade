## Samasya

**Bhooli reading ko sirf usi block ki pehle wali lines se kaise bharein?**

```text
Input   Output
1       5 10 10 7 7 9
5
A 10
A -
B 7
B -
B 9
```

Doosri line blank hai aur A ki hai, jiski aakhri reading 10 hai. Chauthi B ki hai, jiski aakhri reading 7 hai, to use 7 milta hai, baad wala 9 nahi.

## Samasya samjho

- Log time ke order mein hai, to "pehle" ka matlab "upar".
- Sirf usi block ki lines ginti hain.
- Us block mein upar kuch na ho to value `NaN` rehti hai.

> **Note:** theek upar wali line se copy karna aksar galat hota hai.

## Hal tak pahuncho

### Example 1: baari-baari aate do blocks

Log A 3, B 50, A blank, B blank lo. Block A ki values 3, blank hain, jo 3, 3 banti hain. Block B ki 50, blank hain, jo 50, 50 banti hain. Log ke order mein wapas: 3, 50, 3, 50.

**Kyun ye example?** block ko ignore karne wala fill teesri line ko 50 de deta.

### Brute force

Har block ki aakhri likhi reading ek dictionary mein rakho aur log par ek baar chalo. Ye sahi aur linear hai; pandas mein ye yaaddaasht pehle se bani hui hai.

### Optimal

`ffill` aakhri maujood value ko neeche ke blanks mein copy karta hai. Group par, `df.groupby("block")["reading"].ffill()`, ye har block ke liye alag chalta hai. Result mein har asli row ki ek value, asli index ke saath hoti hai, to sort ya merge ki zaroorat nahi. Pehli reading se pehle ke blanks ke paas copy karne ko kuch nahi, wo `NaN` rehte hain.

## Code likho

Input padho, `fill_readings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poore column par `ffill` lagana, ya block se sort karke sorted order lautana.

**Rows alag maalikon ki hon to group ke andar bharo.**
