## Samasya

**`multiset` se diye gaye weight ka theek ek dabba kaise hatayein, aur dabba na ho to kuch na karein?**

```text
Input   Output
5       1
1 250   2
1 250   3
1 500   yes 2 1
2 250   no 2 0
2 100
```

Counter par 250, 250 aur 500 hain. 250 g ka ek dabba bikne par teen mein se do dabbe bachte hain, aur unme se ek ab bhi 250 g ka hai. 100 g ka koi dabba nahi, isliye aakhri step sirf `no` kehta hai.

## Samasya samjho

- Kind `1` hamesha dabba add karta hai, chahe wahi weight pehle se ho.
- Kind `2` zyada se zyada ek dabba hataye, aur sirf theek usi weight ka.

> **Note:** paas ke weight wala dabba uski jagah nahi le sakta.

## Hal tak pahuncho

### Example 1: teen barabar dabbe

Counter par 40, 40, 40 aur 70 hain. Customer 40 maangta hai. `find(40)` teen copies mein se ek par point karta hai, aur us iterator ko erase karne par 40, 40, 70 bachte hain. Ab customer 55 maangta hai. `find(55)` `end()` deta hai, to function `false` return karta hai aur counter waisa hi rehta hai.

**Kyun ye example?** `multiset` mein barabar values alag alag items hain, aur iterator unme se ek ka naam leta hai.

### Brute force

Dabbe ek list mein rakho. Bechne ke liye list par tab tak chalo jab tak `w` weight ka dabba na mile, phir use hatao. Jawab sahi hai, par har sale sab dabbe dekh sakti hai. `2000` steps tak theek hai; bahut zyada par slow hai.

### Optimal

`multiset` values ko sorted rakhta hai. `find(w)` ek copy tak `O(log n)` steps mein pahunchta hai. Agar result `end()` hai to aisa dabba nahi hai. Warna `erase(it)` sirf wahi ek element hatata hai. Value wala `erase(w)` saari barabar values hata deta hai, isliye yahan wo galat tool hai.

## Code likho

Input padho, `sellOne` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (log n + c)) hai aur extra space O(n) hai.

Aam galti: `stall.erase(w)` likhna, jo us weight ke saare dabbe hata deta hai, ya `find` ka result `end()` se compare kiye bina erase karna.

**Ek hatana ho to iterator erase karo, sab hatane ho to value.**
