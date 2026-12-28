## Samasya

**Har shirt apne size ke liye kitni odd hai ye nikaalo, aur sabse odd shirt dhoondho.**

```text
Input         Output
1             1
3 1 2         4.242641 7.348469 5.656854
40.0 60.0
2.00 -1.00
-1.00 2.00
0 43.0 63.0
0 43.0 57.0
0 40.0 64.0
```

Shirts 0 aur 1 ke farq (3, 3) aur (3, -3) hain. Table pehle ko 18 ke root tak ghatata hai aur doosre ko 54 ke root tak uthata hai, isliye jawab row 1 hai.

## Samasya samjho

- Har shirt sirf apne size ke centre se compare hoti hai.
- Diagonal ke bahar ke numbers batate hain ki kaunse naap saath chalte hain.
- Table taiyaar hai; kuch invert nahi karna.

> **Note:** Is naap ka naam Mahalanobis distance hai. Isi tarah ajeeb payments, kharab sensors aur galat labels bhi pakde jaate hain.

## Hal tak pahuncho

### Example 1: do naap wali ek shirt

Farq (1, 2) hai aur table ki rows (2, -1) aur (-1, 1) hain. Farq guna table (0, 1) hai. (1, 2) ke saath uska dot product 2 hai, isliye oddness 1.414 hai.

**Kyun ye example?** Seedhi doori 2.236 hoti, isliye table saaf saaf jawab badalta hai.

### Brute force

Har shirt ke liye d guna d products jodo. Ye sahi hai, par plain Python 4 million products mein se har ek khud karta hai.

### Optimal

`centres[size]` har shirt ko uska centre deta hai. Saare farq ek saath table se multiply karo; result ka shape farq jaisa hi hai. Ab row r sirf row r ke saath chahiye, isliye jagah dar jagah multiply karo, rows mein jodo aur root lo.

## Code likho

Input padho, `odd_shirt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2) hai aur extra space O(n · d) hai.

Aam galti: `z @ m @ z.T` likh kar uska diagonal padhna. Usse har shirt har doosri shirt ke saath nikalti hai, 20,000 kaam ke numbers ke liye 400 million numbers.

**Jab sirf diagonal chahiye, to jagah dar jagah multiply karo aur rows mein jodo.**
