## Samasya

**Wo sabse chhota badlaav (sabse zyada badle pixel ka) nikalo jisse doosri class barabar aa jaaye: har class ke liye, kisi bhi class ke liye, aur poore grey levels mein.**

```text
Input       Output
2           0.000000 13.333333 50.000000
3 2 0       13.333333 14.000000
100 250     -1.000000 0.000000
2 1 0       -1.000000 -1.000000
-1 3 -250
4 1 -300
2 1 1
255
1 0
0 300
```

Case 1 mein doosra pixel 5 levels baad 255 par ruk jaata hai, isliye baaki kaam pehla pixel karta hai aur r 13.33 hai. Deewar ke bina ye 10 lagta.

## Samasya samjho

- Class `y` ke barabar aana hi kaafi hai, isliye gap 0 ho to jawab 0 hai.
- Har rival ki apni sabse achhi photo hai; unhe ek ek karke solve karte hain.
- `whole` poore steps ka jawab hai, `best` ko round karke nahi milta.

> **Note:** Isi wajah se achha model bhi aisi photo par galti karta hai jo hamein same dikhti hai: hazaaron pixels thoda thoda jodte hain, sab nuksaan ki taraf.

## Hal tak pahuncho

### Example 1: do pixels, ek lagbhag safed

Rival 30 peeche hai, v = (4, -1), x = (250, 90). Rooms 5 aur 90 hain. r = 5 tak dono kaam karte hain: faayda 25. Uske baad sirf doosra, har level par 1. Isliye r = 5 + 5 = 10.

**Kyun ye example?** Taakatwar pixel pehle khatam hota hai, isliye seedha 30 / 5 = 6 zyada umeed wala jawab hai.

### Brute force

0 se 255 tak har poora r try karo aur har baar saare pixels jodo. Sahi hai, par har rival ke liye 256 chakkar lagte hain.

### Optimal

r fix ho to har pixel akela kaam karta hai: wo us deewar ki taraf jaata hai jo rival ki madad kare, r tak ya deewar tak. Faayda `|v| * min(r, room)` ka sum hai. Ye sirf wahan mudta hai jahan r kisi room ke barabar ho. Room se sort karo, running sums se har mod par faayda lo, gap poora karne wala pehla mod chuno aur ek seedhi line solve karo. Rooms poore numbers hain, isliye r ko upar round karne par poore steps wali sahi photo milti hai, aur usse chhota kuch nahi chalta.

## Code likho

Input padho, `flip_radius` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k d log d) hai aur extra space O(k d) hai.

Aam galti: Sirf doosre sabse bade score wali class dekhna. Bahut peeche wali class ke weights ka farq kahin bada ho sakta hai aur us tak pahunchna aasan.

**Budget fix karo, har pixel ko apna sabse bura karne do, phir poocho ki sum kab kaafi hai.**
