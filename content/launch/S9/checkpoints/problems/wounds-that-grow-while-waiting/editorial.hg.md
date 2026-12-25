## Samasya

**Patients ka aisa order banao ki aakhri dressing sabse jaldi khatam ho, jab der se shuru karne par dressing lambi ho jaati hai.**

```text
Input   Output
4       36
5 1
3 0
2 2
4 4
```

Order 3, 4, 1, 2 minute 2, 14, 33 aur 36 par khatam hota hai. Jis patient ka zakhm nahi badhta wo aakhir me jaati hai.

## Samasya samjho

- Minute `T` par shuru hui dressing `T × (b + 1) + a` par khatam hoti hai.
- `b = 0` wali patient jab bhi ho utna hi time leti hai, par baakiyon ko late karti hai, to wo aakhir me jaati hai.
- Remainder sirf aakhri sabse chhote number ka lena hai.

> **Note:** Asli numbers compare karne ke liye bahut bade hain. Isliye order kisi niyam se aana chahiye, khatam hone ke minute compare karke nahi.

## Hal tak pahuncho

### Example 1: chhota kaam jise rukna chahiye

Do patients lo: `a = 1, b = 0` aur `a = 10, b = 3`. Chhota pehle karne par `1`, phir `1 × 4 + 10 = 14`. Ulta karne par `10`, phir `11`. Lambi dressing pehle jaati hai.

**Kyun ye example?** Isse dikhta hai ki zakhm badhte hon to sabse chhoti dressing pehle karna galat hai.

### Brute force

Har order ko exact bade integers se try karo. Ye sirf 7 ya 8 patients ke liye chalta hai, 50000 patients ke orders bahut zyada hain.

### Optimal

Do padosi `i` aur `j` minute `T` par shuru hon. Order `i, j` `T(b_i+1)(b_j+1) + a_i(b_j+1) + a_j` par khatam hota hai. Pehla hissa dono orders me same hai, to `i` ko pehle rakhna behtar hai jab `a_i × b_j < a_j × b_i`. Ye ratios `a / b` ki tulna hai. Usse sort karo, phir ek baar `now = now × (b + 1) + a` modulo `1000000007` chalao. Jodi jaldi khatam ho to baad walon ka fayda hi hai.

## Code likho

Input padho, `lastMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:wounds-that-grow-while-waiting-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: remainder lene ke baad do khatam hone ke minute compare karna, jisse unka order kho jaata hai.

**Jab order tumhare haath me ho, to do padosiyon ko compare karo aur dekho kya same rehta hai.**
