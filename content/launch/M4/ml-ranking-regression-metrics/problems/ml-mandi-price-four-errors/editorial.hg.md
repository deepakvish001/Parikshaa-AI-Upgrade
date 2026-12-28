## Samasya

**Guesses ko chaar tareekon se naapo: aam miss, squares ka mean, uska root, aur hamesha mean bolne ke mukable faayda.**

```text
Input                 Output
2                     50.000000 5000.000000 70.710678 0.600000
4                     10.000000 300.000000 17.320508 0.000000
2000 2200 2100 2300
2100 2200 2000 2300
3
1500 1500 1500
1500 1530 1500
```

Chaar din mein 100 ke do miss MAE 50 dete hain. Unke squares se MSE 5000 aur RMSE 70.71 aata hai, MAE se bada kyunki misses barabar nahi hain. 50000 ke failaav ke saamne squares ka sum, 20000, R2 ko 0.6 par chhodta hai.

## Samasya samjho

- MAE aur RMSE rupayon mein hain, MSE squared rupayon mein, aur R2 ki koi unit nahi.
- Barabar asli prices ke liye alag rule chahiye, kyunki failaav 0 hai.
- Prices `int32` mein aate hain, jo 2147483647 par khatam hota hai.

> **Note:** RMSE kabhi MAE se kam nahi hota. Dono mein bada farq ho to samjho ki kuch din bahut galat gaye.

## Hal tak pahuncho

### Example 1: tamaatar ke teen din

Asli prices 40, 50, 60 aur guesses 43, 50, 54. Misses 3, 0, -6 hain. Sizes ka sum 9 hai, isliye MAE 3 hai. Squares ka sum 45 hai, isliye MSE 15 aur RMSE 3.87 hai. Mean price 50 hai aur failaav 100 + 0 + 100 = 200, isliye R2 1 - 45/200 = 0.775 hai.

**Kyun ye example?** Ek miss doosre se sirf double hai, phir bhi 45 squares mein se 36 usi se aate hain.

### Brute force

Loop mein har din par chalo aur sums jodte jao. Zyada se zyada 50,000 steps lagte hain aur jawab sahi hai, par Python har price ko alag object ki tarah sambhalta hai.

### Optimal

Pehle dono arrays ko `float64` mein badlo. Ek baar subtract karke misses banao; unke sizes aur squares poore array ke steps hain. Sabse chhote aur sabse bade asli price se dekho ki sab barabar hain ya nahi. Agar nahi, to squares ke mean ko mean price se squared doori ke mean se divide karo.

## Code likho

Input padho, `four_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `int32` mein hi square karna. 50000 rupaye ke miss ka square 2500000000 hona chahiye, par result ghoom kar negative number ban jaata hai aur koi error nahi dikhta.

**Misses ka ek array chaaron numbers deta hai, bas uske type mein squares ke liye jagah ho.**
