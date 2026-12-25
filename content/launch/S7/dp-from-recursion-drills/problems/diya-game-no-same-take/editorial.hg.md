## Samasya

**Wo sabse chhota pehla amount nikaalo jisse Ila diya game pakka jeete.**

```text
Input   Output
5 2     1
1 2
```

5 diyon aur amounts 1, 2 me pehle 1 uthane se cousin aakhir me aise phasta hai ki bacha amount banned hota hai.

## Samasya samjho

- Banned sirf wahi amount hai jo theek pichhli baari me uthaya gaya.
- Jiske paas koi allowed chaal nahi wo haarta hai, chahe diye bache hon.
- Pehli baari me kuch banned nahi.

> **Note:** State: bache diye aur abhi uthaya amount. Transition: koi doosra fit hone wala amount uthao. Base case: chaal nahi to haar.

## Hal tak pahuncho

### Example 1: amounts 1 aur 3

Amounts 1 aur 3, diye 4: 1 uthao to 3 bache, cousin sirf 3 le sakta hai aur thali khaali. 3 uthao to 1 bache, cousin 1 lekar jeet jaata hai. To koi pehli chaal nahi jitati, jawab 0.

**Kyun ye example?** Isse dikhta hai ki ban fayda bhi de sakta hai aur nuksaan bhi, isliye aam game ka jawab galat hai.

### Brute force

Har chaal aur har jawab bina yaad rakhe try karo. Games ka tree exponential badhta hai.

### Optimal

State (diye, aakhri amount) hai. Fix ginti x par dekho kaunse amounts jitate hain: m tab jitata hai jab state (x − m, m) haari ho. Wo state haari tab hai jab x − m par koi jitane wali chaal nahi, ya ek hi hai aur wo m hai, jo ab banned hai. To har x ke liye jitane wali chaalon ki ginti, do tak, aur unme se ek kaafi hai. Har x par zyada se zyada das steps.

## Code likho

Input padho, `firstMove` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diya-game-no-same-take-run]]

Time complexity O(n · k) hai aur extra space O(n) hai.

Aam galti: sirf diyon se game solve karna, jo ban bhool jaata hai.

**Jab sirf ek value banned ho, to best do options rakho.**
