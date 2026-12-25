## Samasya

**Sabse kam total nuksaan batao jab ek boat dheemi side crane use kar sakti hai.**

```text
Input   Output
3 2     27
4 1
2 3
3 3
```

Side crane ke bina nuksaan 30 hai, aur teesri boat ko hataane se 3 bachte hain.

## Samasya samjho

- Boat ka nuksaan `w` guna wo minute hai jab uski utraai khatam hoti hai.
- Side crane apni boat `t + d` par khatam karti hai, main crane chahe jo kare.
- Side crane use karna zaroori nahi.

> **Note:** Sabse bhaari ya sabse lambi boat hi hataana hamesha sahi nahi hota.

## Hal tak pahuncho

### Example 1: do padosiyon ko badalna

`t, w` wali boats 2, 1 aur 1, 3 lo. Pehli phir doosri ka nuksaan 2 + 9 = 11. Ulta order 3 + 3 = 6. Chhote `t / w` wali boat pehle jaati hai.

**Kyun ye example?** Aisa har sorting rule do padosiyon ko compare karke sabit hota hai, kyunki baaki boats par asar nahi padta.

### Brute force

Har side boat aur har order try karna factorial hai. Sahi order ke saath bhi har side boat ke liye dobara ginna 10 billion steps leta hai.

### Optimal

Padosi `a` aur `b` ko badalne se nuksaan me `t_b·w_a` aur `t_a·w_b` ka fark aata hai, to chhota `t / w` pehle. Ek boat hataane ke baad bhi ye sach rehta hai. Isliye ek baar sort karo. Order par chalte hue clock aur aage wali boats ka total weight rakho. Boat hataane se uska `w · clock` aur `t` guna wo aage ka weight bachta hai, aur `w · (t + d)` lagta hai. Sabse bada fayda ghatao, ya kuch nahi.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-boat-to-the-side-pier-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: fayde ka doosra hissa bhool jaana, yaani hatayi boat ke peeche wali sab boats ka bacha time.

**Ek baar sort karo, phir har item hataane ki keemat constant time me lagao.**
