## Samasya

**Kaunse parameter types se har function utna hi badle aur copy kare jitna chahiye?**

```text
Input   Output
2 4     yes 0
10 5    1 5 1
20 3    3 1
3 1 2   no 1
2 1 4
1 1 2
3 1 2
```

Book 1 mein 3 ke mukable 5 phate pages hain, to wo kharab hai. Trial batata hai ki 4 jodne par 1 bachega, par asli book mein 5 hi rehte hain, aur ek copy gini jaati hai.

## Samasya samjho

- Har request ke baad copy counter print hota hai, isliye faltu copy output badal deti hai.
- Trial ko asli book waisi hi chhodni hai.

> **Note:** do bade objects ke baare mein sawaal poochne mein unhe kabhi copy nahi karna chahiye.

## Hal tak pahuncho

### Example 1: pehle trial phir repair

Ek book mein 8 phate pages hain. `k` 3 wale `trial` ko apni book milti hai, wo use 5 tak jodkar 5 lautata hai; asli mein ab bhi 8 hain aur counter 1. Phir `k` 3 wale `repair` ko asli book milti hai aur usmein 5 bachte hain. Counter 1 hi rehta hai.

**Kyun ye example?** numbers wahi aate hain, par do mein se sirf ek call library ki book badalti hai.

### Brute force

Sab kuch by value do aur result `main` mein haath se wapas copy karo. Starter ka `main` aisa nahi karta, aur counter pol khol deta.

### Optimal

`repair` `Book&` leta hai, to caller ki book par kaam karta hai. `trial` `Book` leta hai, jisse ek copy banti hai jise wo khul kar jod sakta hai, aur us par `repair` bhi chala sakta hai, kyunki copy ka reference aur kuch copy nahi karta. `worse` do const references leta hai.

## Code likho

Input padho, `repair` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: `worse` mein books by value lena, jisse jawab sahi aate hain par copy count galat.

**Parameter type isse chuno ki function ko object ke saath kya karne ki ijazat hai.**
