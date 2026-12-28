## Samasya

**Har model ko uski prices ka weighted average do, jahan price us chance ke log ka minus hai jo sach mein hui baat ko diya gaya tha.**

```text
Input           Output
1               0.277438580 1.536303919
3 2 3.00 1.00
1 0 0
2.000 -1.000
-1.000 0.000
0.000 3.000
```

Model 1 weight 3 ke saath 0.126928 deta hai, aur weight 1 ke saath 0.313262 aur 0.693147. Sum 1.387193 bhaag kul weight 5 hota hai 0.277439.

## Samasya samjho

- Weight din ka hai, isliye sab models ke liye wahi hai.
- Pakke aur galat guess ki price lagbhag score ke size jitni hoti hai.
- Dono weights double karne se kuch nahi badalta, kyunki average unke sum se bhaag karta hai.

> **Note:** Jo model hamesha 99 percent pakka ho aur das din mein ek baar galat ho, wo har baar 80 percent bolne wale model se peeche reh sakta hai.

## Hal tak pahuncho

### Example 1: ek pakki galti

Do baarish wale din, weights 1. Model scores 3 aur -50 deta hai. Pehli price 0.048587 hai, doosri 50. Average lagbhag 25.02 hai. Chance ko 1e-15 tak uthane par doosri price score -50 ke liye 34.54 hoti, aur -5000 ke liye bhi.

**Kyun ye example?** Uthaya hua chance theek lagta hai, par wo chhupa deta hai ki sabse bura guess kitna bura tha.

### Brute force

Ek ek guess lene mein limits par 60,000 steps lagte hain, har ek mein do ya teen calls. Jab tak formula score ke sign se chuna jaaye, ye sahi hai.

### Optimal

Chance ko logarithm ke andar daalo. Baarish wale din price $\log(1 + e^{-z})$ ban jaati hai, sookhe din $\log(1 + e^{z})$. Isliye har din ko ek side do, +1 ya -1, shape `(n, 1)` ke column mein, aur poora table `np.logaddexp(0, -side * z)` hai. Din ke weights length $n$ ki list hain; table ke saath uska product har model ke liye ek saath dinon par jod deta hai. Weights ke sum se bhaag karo, ye dekhkar ki wo 0 nahi hai.

## Code likho

Input padho, `guess_prices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m) hai aur extra space O(n m) hai.

Aam galti: `rained` ko shape `(n,)` mein hi `(n, m)` table ke paas rakhna. Ye fail hota hai, ya isse bura, $n = m$ par chupchaap dinon ki tulna models se karta hai.

**Loss score se nikaalo, chance se nahi; average weight se karo, ginti se nahi.**
