## Samasya

**Sab `n` thailon me kam se kam moves me barabar chitthiyan karo, ya batao ki ye ho hi nahi sakta.**

```text
Input     Output
4         4
1 1 0 6
```

Total 8 hai, to har thaile ko 2 chahiye. Pehle teen thailon me 1, 1 aur 2 ki kami hai, aur aakhri me 4 zyada. Wo har move me ek hi chitthi deta hai, isliye 4 moves chahiye.

## Samasya samjho

- Ek move me kai thaile saath kaam kar sakte hain, par har thaila zyada se zyada ek chitthi deta hai.
- Thaila ek hi move me dono padosiyon se le sakta hai.
- Agar total `n` se divide nahi hota to `-1` print karo.

> **Note:** Jawab lagbhag 2.5 × 10^9 ho sakta hai, jo 32-bit int me nahi aata.

## Hal tak pahuncho

### Example 1: paanch thaile

3, 0, 0, 7, 0 lo. Total 10 hai, to har ek ko 2 chahiye. Har thaile ka extra +1, -2, -2, +5, -2 hai. Cuts par running sum 1, -1, -3 aur 2 hai. Inme size me sabse bada 3 hai. Par chauthe thaile me 5 zyada hain, to jawab 5 hai.

**Kyun ye example?** Sirf cuts dekhte to 3 milta. Akela bhara thaila zyada moves maangta hai.

### Brute force

Ek move se banne wali har state dekho, phir do move wali, aur aise aage. Har move me `3^n` tak choices hain, to ye sirf kuch chhote thailon par chalta hai.

### Optimal

`target` yaani total divided by `n`. Thaile `i` ke baad wale cut ko dekho. Baayen hisse ka extra `load - target` ka running sum hai, aur utni chitthiyan cut paar karni hi hain. Ek direction me cut ke paas ek hi thaila hai, to ek move me ek hi paar hoti hai, yaani kam se kam utne moves. Jis thaile ka extra `s` hai wo har move me ek hi deta hai, to kam se kam `s` moves bhi chahiye. Kami is tarah rok nahi lagati, kyunki thaila ek saath do le sakta hai. Dono bounds saath poore ho sakte hain, isliye jawab in sab me sabse bada hai.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-postbags-even-out-move-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: kami ke size ko extra ki tarah ginna, ya sirf cuts check karna.

**Jab cheezein parallel chalti hain, to jawab sabse bura bottleneck hai: sabse busy cut ya sabse busy source.**
