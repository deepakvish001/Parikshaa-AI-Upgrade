## Samasya

**Bill amount, bache items aur galat removals nikaalo.**

```text
Input    Output
5        80 2 1
+ 7 50
+ 9 30
+ 7 40
- 7
- 5
```

Scans 50, 30 aur 40 jodte hain. Code 7 ka removal sabse nayi copy, 40, hatata hai, to 80 aur 2 items bachte hain. Code 5 ke paas kuch nahi, to 1 galat removal.

## Samasya samjho

- Removal sirf code batata hai, price nahi.
- Us code ki sabse nayi copy pehle hatti hai.
- Jis removal ki koi copy nahi, wo sirf galat count badalta hai.

> **Note:** Ek code ke kai price ho sakte hain, isliye har code ki sirf ginti kaafi nahi. Har price kram me yaad rakhna padta hai.

## Hal tak pahuncho

### Example 1: ek code ke do price

Code 2 ko 15 par, phir 35 par scan karo. Ab code 2 ek baar hatao: 35 jaata hai aur 15 bachta hai. Phir hatao: 0 bachta hai. Teesra removal galat hai. Jawab 0, 0, 1.

**Kyun ye example?** Isse hatane ka kram aur khaali dher wali jaanch dono dikhte hain.

### Brute force

Bill ko ek list me rakho aur har removal par peeche se dhoondo. 50000 scans aur 50000 galat removals par ye karib 2.5 billion steps hai.

### Optimal

Hash map me har code ka apna prices ka stack hota hai. Scan price push karta hai. Removal pehle khaali stack check karke use galat ginta hai, warna pop karta hai. Amount aur item count usi waqt update karo, taaki aakhir me kuch jodna na pade. Amount 64-bit rakho: wo 10^11 tak ja sakta hai.

## Code likho

Input padho, `billSummary` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:billing-scanner-remove-last-sc-run]]

Time complexity O(n) on average hai aur extra space O(n) hai.

Aam galti: amount ko `int` me rakhna. Sabse mehenge lagbhag 2000 items ke baad wo overflow ho jaata hai.

**Ek key, ek stack, aur pop se pehle khaali hone ki jaanch.**
