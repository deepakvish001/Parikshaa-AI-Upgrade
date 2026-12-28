## Samasya

**Ek program theek karo jo chhoti layer ke slopes ki table bharta hai, taaki shape, numbers aur inputs teeno sahi hon.**

```text
Input    Output
1        2 3
2 3      1.000000 2.000000 0.000000
1 2 0    0.000000 -0.419974 1.259923
0 -1 3   0.000000 0.000000 0.000000
0 1
0 0 0
```

Doosri row 0.419974 guna (0, −1, 3) hai, kyunki output 2 tanh(1) par hai, aur 2 outputs ke liye table mein 2 rows hain.

## Samasya samjho

- Row `i` output `i` ki hai, column `j` input `j` ka.
- Output ki pehli line shape hai, isliye leti hui table turant dikh jaati hai.
- `x` call ke baad print hota hai: wo hila hua nahi hona chahiye.

> **Note:** `ahead = x` usi array ko doosra naam deta hai. Ek naam se likho to doosre naam mein bhi badla hua dikhta hai.

## Hal tak pahuncho

### Example 1: ek input wali layer

y = tanh(x) ko x = 0 par H = 0.1 ke saath lo. Toota program tanh(0.1) = 0.0997 ki tulna tanh(0) se karta hai, kyunki 0.1 se neeche aane par wo phir 0 par pahunchta hai. 0.2 se divide karke use 0.498 milta hai. Sahi jodi, 0.1 aur −0.1, se 0.997 milta hai.

**Kyun ye example?** Ek input ho to shape kismat se sahi hai, isliye aadha hone wali galti akeli dikhti hai.

### Brute force

Hilana chhod do. tanh ka slope 1 minus uska square hai, isliye har entry wo number guna weight hai. Isse repair ki jaanch bhi hoti hai.

### Optimal

Do repairs. Upar ke kadam ke liye `x.copy()` lo aur neeche ke kadam ke liye phir se, taaki points 2H door hon aur x waisa hi rahe. Table mein har output ki ek row banao, aur input j ka result column j mein likho, kyunki ek baar hilane se pata chalta hai ki har output us input se kaise hilta hai.

## Code likho

Input padho, `slope_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * n^2) hai aur extra space O(m * n) hai.

Aam galti: Wajah dhoondhne ke bajay result ko double kar dena. Wo ek taraf ka slope hai, aur jahan tanh mudta hai wahan uski galti tolerance se kai guna badi hai.

**Ek baar hilane se ek column bharta hai, aur hilti copy hai.**
