## Samasya

**Generator ek chanda dabbe ka total kaise rakhe aur bheji gayi har value se use kaise badle?**

```text
Input   Output
1 5     40
100     70
1 40    40
1 30    90
1 0     full 3
1 50
1 10
```

Calls 40 aur 30 jodti hain, zero 30 nikalta hai, phir 50 se 90 aur 10 se theek 100 hota hai, isliye generator bache hue 3 chande return karta hai.

## Samasya samjho

- Har dabba apna alag generator object hai jiske apne local variables hain.
- `0` andar bacha sabse naya chanda nikalta hai, isliye chandon ka order matter karta hai.
- Theek goal tak pahunchna kaafi hai.

> **Note:** generator return kar chuka ho to `next` bina value ke `done` deta hai.

## Hal tak pahuncho

### Example 1: wapas liya gaya chanda

Goal 20. Pehla `next` `yield 0` tak chalta hai aur rukta hai. `next(8)` se `x` 8 banta hai: wo push hota hai aur 8 yield hota hai. `next(0)` 8 ko pop karke 0 yield karta hai. `next(25)` 25 push karta hai; total 20 paar karta hai, loop khatam hota hai aur generator 1 return karta hai.

**Kyun ye example?** har value usi ek `yield` par aati hai, aur stack tay karta hai ki kya bacha.

### Brute force

Har dabbe ki list rakho aur har call ke baad use dobara jodo. Ek dabbe aur 20000 chandon par ye lagbhag 2 · 10^8 jod hain, sab dohraya hua kaam.

### Optimal

`while (total < goal)` ke andar ek `yield total` rakho. Us expression ki value wahi hai jo agli call bhejti hai, loop body use sambhalti hai, aur agla `yield` naya total batata hai. Stack ki tarah ek local array aur total ke liye ek number se har call ka kaam constant hai, aur har dabbe ka apna joda hai.

## Code likho

Input padho, `donationTin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: padhne ke liye ek `yield` aur batane ke liye doosra likhna; phir values kho jaati hain.

**Loop mein ek `yield` bata bhi sakta hai aur sun bhi sakta hai.**
