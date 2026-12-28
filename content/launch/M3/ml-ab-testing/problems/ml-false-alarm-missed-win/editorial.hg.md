## Samasya

**Purani p-values aur sach se naapo ki rule kitni baar jhootha alarm deta hai, kitni baar asli effect chhodta hai aur kitni baar use dhoondh leta hai.**

```text
Input                                                     Output
2                                                         0.333333333 0.400000000 0.600000000
8 0.0500                                                  0.500000000 -1.000000000 -1.000000000
0.0300 0.0500 0.6000 0.2000 0.0100 0.3000 0.0800 0.0020
0 1 1 0 1 1 0 1
2 0.1000
0.5000 0.0700
0 0
```

Bina effect wale teen experiments mein sirf 0.03 hi 0.05 tak hai, isliye type I 1/3 hai. Paanch asli mein se do chhoot gaye, isliye type II 0.4 aur power 0.6 hai.

## Samasya samjho

- Group sach se tay hota hai, jawab p-value se.
- Type II aur power ka group ek hi hai, isliye unka jod 1 hai.
- `-1` ka matlab "naapne ke liye koi experiment nahi", kharab result nahi.

> **Note:** `alpha` badhane se zyada asli effects milte hain aur jhoothe alarm bhi badhte hain. Koi bhi `alpha` dono galtiyan kam nahi karta; wo sirf zyada data karta hai.

## Hal tak pahuncho

### Example 1: app ke naye banners ka test

Alpha 0.1 hai. Kuch na karne wale do banners ki p-values 0.1 aur 0.7 hain, aur kaam karne wale chaar ki 0.02, 0.3, 0.09 aur 0.05. Type I 1/2 hai, kyunki 0.1 line par hai. Chaar mein se ek chhoota: type II 0.25 aur power 0.75.

**Kyun ye example?** Groups ke size alag hain aur ek value line par hai, yahi do jagah ginti galat hoti hai.

### Brute force

List par chaar counters ke saath chalo, sach aur jawab ki har jodi ke liye ek. Ek hi pass hai, aur 50,000 experiments par seedha loop theek hai, bas poore arrays se dheema.

### Optimal

Saari p-values ko ek saath `alpha` se compare karo, True aur False milenge. Mask se ek sach wale group ki jagah rakho; True aur False ka mean us group mein haan ka hissa hai. Har group ke liye yahi karo, pehle dekho ki wo khaali to nahi, aur type II rate ko 1 minus power lo.

## Code likho

Input padho, `error_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Jhoothe alarm ko "ye kaam karta hai" wale jawabon ki ginti se divide karna. Wo batata hai ki bataayi gayi jeet mein kitni jhoothi hain, jo is par tika hai ki asli effects kitne the.

**Divide karne se pehle bolo "kaunse experiments mein se?".**
