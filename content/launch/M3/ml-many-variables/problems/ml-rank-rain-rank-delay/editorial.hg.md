## Samasya

**Har value ki jagah uski apni list mein uska place rakho, barabar values average baantein, aur dekho ki places ki dono lists kitni saath chalti hain.**

```text
Input            Output
1                0.872082
5
10 20 20 35 90
5 8 6 20 19
```

20 mm wale do din place 2 aur 3 baant lete hain, isliye dono ko 2.5 milta hai. Phir products ka sum 8.5 hai aur jawab 8.5 / sqrt(95).

## Samasya samjho

- Sirf order ka matlab hai: sabse lambi deri 25 minute ho ya 900, baat ek hi hai.
- Places ka mean hamesha (n + 1) / 2 hota hai, ties hon ya na hon.
- Barabar values wali list ke saare places mean par hote hain, isliye neeche 0 aata hai aur rule 0 kehta hai.

> **Note:** Har badhte rishte ke liye jawab 1 hai, curve ho tab bhi. Sizes ka correlation sirf seedhi line par 1 hota hai.

## Hal tak pahuncho

### Example 1: chaar shaamein

Baarish 0, 0, 0, 6 ke places 2, 2, 2, 4 hain. Deri 3, 8, 5, 9 ke 1, 3, 2, 4 hain. 2.5 ke aas paas products ka sum 3 hai, squares ke sum 3 aur 5, isliye jawab 3 / sqrt(15) hai, lagbhag 0.77.

**Kyun ye example?** Asli data mein sookhe din barabar hote hain, isliye ties ka bada group aam baat hai.

### Brute force

Har value ke liye chhoti aur barabar values gino. 50,000 dinon par dono lists ke liye 5 billion comparisons bante hain.

### Optimal

Alag values ko sort karo aur har ek ko gino. Counts ka running sum har group ka aakhri place hai, aur usse (size - 1) ka aadha kam average place. Use har din ko wapas do aur places par correlation ka formula lagao.

## Code likho

Input padho, `order_match` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Sort ke baad ki position ko hi place maan lena. Tab do barabar dinon ko alag places milte hain, aur jawab is par tika hota hai ki kaun pehle likha gaya.

**Pehle sizes ko sahi places mein badlo; baaki wahi aam correlation hai.**
