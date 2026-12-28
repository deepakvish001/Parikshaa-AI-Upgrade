## Samasya

**Rukne wali jaanch theek karo, taaki return hue scores asli scores ke utne hi paas hon jitna vaada hai.**

```text
Input      Output
1          4.000000 8.000000
2 2 0.50   1 0
100 0
0 100
0 100
100 0
1 0
4 5
```

Khoonti 1 hamesha 4 kamaati hai, keemat 8, aur khoonti 0 ke liye wahan koodna sabse achha hai, keemat 0.5 * 8 = 4.

## Samasya samjho

- Aakhri badlaav aur bacha hua error do alag numbers hain.
- Score badh bhi sakta hai aur gir bhi, isliye badlaav ki absolute value chahiye.
- Levers aakhri scores se padhe jaate hain, barabari ke liye chhoti margin ke saath.

> **Note:** Starter mein do galtiyan hain. Sirf ek theek karne par bhi scores galat rehte hain.

## Hal tak pahuncho

### Example 1: ek khoonti, ek point

Ek khoonti, har khinchav par 1 point aur gamma 0.9 lo. Sach 1 / 0.1 = 10 hai. 22 sweeps ke baad score lagbhag 9.015 hai, aur aakhri badlaav lagbhag 0.109 tha. Baad ke badlaav 0.098, 0.089 aur aage jodte hain: kul 0.9 / 0.1 * 0.109 = 0.985, theek utna hi jitna baaki hai.

**Kyun ye example?** Ek khoonti par ye formula sirf seema nahi, khud error hai.

### Brute force

Levers tay karo, linear equations exact solve karo aur levers ko sudhaaro jab tak wo tik na jaayein. Ismein rukne ka niyam nahi chahiye, par 60 khoontiyon par saade loops har round mein laakhon steps lete hain.

### Optimal

Ek sweep do score tables ke beech ki doori ko kam se kam gamma guna chhota karta hai. Isliye sabse bade absolute badlaav d ke baad agla zyada se zyada gamma d hai, phir gamma square d; sab milakar zyada se zyada d * gamma / (1 - gamma). Jab ye `close` se zyada na ho, tab ruko.

## Code likho

Input padho, `settle_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sweeps * S^2 A) hai aur extra space O(S^2 A) hai.

Aam galti: Jaanch ko bas das ya sau guna sakht kar dena. Ye tab tak chalta hai jab tak koi 1 ke aur paas wale gamma se na khele.

**Ye mat poochho ki aakhri sweep kitna hila, ye poochho ki baad ke saare sweeps ab bhi kitna hila sakte hain.**
