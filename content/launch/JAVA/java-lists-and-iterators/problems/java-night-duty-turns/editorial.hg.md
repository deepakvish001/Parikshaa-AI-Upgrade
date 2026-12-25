## Samasya

**Duty list ko usi jagah ghumana, ulta karna aur badalna kaise hota hai?**

```text
Input            Output
3 4              ravi
amit ravi neha   ravi neha amit
F 4
T
V
X 1 3
```

Teen students mein chaar raatein ek raat ke barabar hain, to `ravi` pehle hai. Phir ulta karke dono sire badalne se aakhri line milti hai.

## Samasya samjho

- `F` aage wale ko peeche bhejta hai, `K` ulta karta hai.
- `X` mein positions 1 se shuru hain.
- Ginti `int` mein shayad na samaye.

> **Note:** teeno tools di hui list ko badalte hain; kuch return nahi karte.

## Hal tak pahuncho

### Example 1: ek raat aage

List `a b c d` hai. Ek raat aage se `b c d a` banta hai. `Collections.rotate(duty, 1)` se `d a b c` banta, jo ulta hai, to aage ke liye distance `-1` chahiye. Chhe raatein `6 % 4 = 2` raatein hain: `c d a b`.

**Kyun ye example?** isse `rotate` ki disha pakki hoti hai aur dikhta hai ki sirf remainder kyun matter karta hai.

### Brute force

Har raat ek student ko ek ek karke khiskao. Ye sahi hai par 10^18 tak ki ginti mein kabhi khatam nahi hoga. List ko remainder par kaat kar hisse jodna seedha tez tareeka hai.

### Optimal

`rotate(list, d)` har element ko `d` jagah ant ki taraf le jaata hai, aur negative `d` aage ki taraf. Isliye `F` mein `-(int)(a % n)` aur `K` mein `(int)(a % n)`; remainder tab lo jab `a` abhi `long` hai. `reverse(list)` order ulta karta hai, aur `swap(list, i, j)` do index badalta hai, to positions se 1 ghatao.

## Code likho

Input padho, `apply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: `(int) a % n` likhna, jo pehle cast karta hai aur upar ke bits kho deta hai.

**Pehle chhota karo, phir cast karo, aur yaad rakho positive rotate ant ki taraf jaata hai.**
