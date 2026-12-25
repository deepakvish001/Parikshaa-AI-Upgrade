## Samasya

**Stall table ki kaunsi rows sasti aur jaldi wali hain, ya unka coupon hai?**

```text
Input         Output
1             s1 s3
3 100 15
s1 80 10 0
s2 150 5 0
s3 300 40 1
```

Sample 1 mein stall `s1` dono limits pass karta hai. `s2` price limit mein fail hai aur coupon nahi hai. `s3` dono limits mein fail hai, par coupon kaafi hai.

## Samasya samjho

- Price aur wait dono limit ke andar hone chahiye; "zyada se zyada" mein limit khud bhi aati hai.
- Sirf coupon hi kaafi hai, baaki do values kuch bhi hon.
- Rows apne purane order mein hi rehti hain.

> **Note:** rule mein "or" ke andar "and" hai, isliye brackets zaroori hain.

## Hal tak pahuncho

### Example 1: teen snack stalls

Budget 60 aur wait limit 20 lo. Pehla stall 40 ka hai aur wait 25, doosra 60 ka aur wait 20, teesra 200 ka par coupon hai. Price mask true, true, false hai. Wait mask false, true, false hai. `&` se sirf doosra bachta hai. `|` aur coupon mask se teesra bhi aa jaata hai. To jawab doosra aur teesra stall hai.

**Kyun ye example?** isme har condition ek baar fail hoti hai aur coupon dono ko override karta hai.

### Brute force

Rows par loop chalao, `if` se rule check karo aur theek wali jama karo. Ye sahi hai aur har row ka ek step leta hai, par table par Python loop slow aur lamba hota hai.

### Optimal

`stalls["price"] <= budget` jaisa comparison poora `True` aur `False` ka column deta hai. Columns ko `&` aur `|` se jodo, jo row by row kaam karte hain, aur result ko `stalls[...]` mein do. Brackets isliye chahiye kyunki `&` `<=` se pehle judta hai.

## Code likho

Input padho, `pick_stalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `&` ki jagah `and` likhna, jo error deta hai, ya coupon ko wait ke saath bracket mein daal dena.

**Masks ko naam do, phir brackets ke saath jodo.**
