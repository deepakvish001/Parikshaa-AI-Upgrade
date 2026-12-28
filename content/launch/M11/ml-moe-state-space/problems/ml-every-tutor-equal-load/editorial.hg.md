## Samasya

**Har sawaal ko ek tutor do, har tutor ko zyada se zyada `cap`, aur total score sabse bada rakho.**

```text
Input   Output
1       1 0 0
3 2 2
5 4
6 1
9 2
```

Tutor 0 sabka pasandida hai par uske paas do jagah hain. Hatne par sabse kam nuksaan sawaal 0 ka hai, isliye wo tutor 1 par jaata hai.

## Samasya samjho

- Har sawaal ko baithna hi hai, score negative ho tab bhi.
- Sabse bada total kai jawab de sakte hain; koi bhi sahi hai.
- `E` bahut chhota hai, `n` nahi: har sawaal ka kaam zyadatar `E` par tikna chahiye.

> **Note:** Ye layer barabar load majboor karti hai, bina penalty aur bina token drop kiye.

## Hal tak pahuncho

### Example 1: do dhakkon ki chain

Teen tutors, har ek mein ek jagah. Q1 ke scores 9, 8, 0 hain, wo tutor 0 leta hai. Q2 ke 7, 8, 6 hain, wo tutor 1 leta hai. Q3 ke 10, 2, 1 hain. Khaali tutor 2 lene par sirf 1 judta hai. Uske bajaay wo 10 par tutor 0 leta hai, Q1 tutor 1 par jaakar 1 khota hai, Q2 tutor 2 par jaakar 2 khota hai: 7 zyada. Total 17 + 7 = 24.

**Kyun ye example?** Ek akela dhakka itna kaam nahi aata: Q1 ko seedha tutor 2 par bhejne se 9 ka nuksaan hai.

### Brute force

Saare jawab aazmao, ya har load list ka sabse achha total rakho. 8 tutors aur 250 jagah par aisi lists bahut zyada hain.

### Optimal

Ab tak ke sawaalon ki sabse achhi seating rakho. Tutors p aur e ke liye `move[p, e]` p ke ek sawaal ko e par bhejne ka sabse chhota nuksaan hai. Naya sawaal tutor e tak `-S[q, e]` cost par pahunchta hai, aur chains mein `move` cost judti hai, isliye saari jodiyon ko tab tak dekho jab tak kuch sasta na ho. Khaali jagah wale sabse saste tutor par ruko, chain ko ulta chalakar lagu karo, aur `move` sirf uske tutors ke liye dobara banao. Sabse achhi seating aur sabse sasti chain milkar phir sabse achhi seating deti hain.

## Code likho

Input padho, `best_seats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n (E^3 + n E)) hai aur extra space O(n + E^2) hai.

Aam galti: Sirf ek dhakka maan lena. Beech ke tutors bhi bhare hon to faayda lambi chain ke ant mein hota hai.

**Items bahut, jagahein kam: khoj jagahon ke beech karo.**
