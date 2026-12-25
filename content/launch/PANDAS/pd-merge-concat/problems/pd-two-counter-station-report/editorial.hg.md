## Samasya

**Kin bookings ko kisi zone mein nahi rakh sakte, aur har zone pair ke beech kitna maal gaya?**

```text
Input          Output
1              1
3 2 2          N 2
pnbe east      2
jp west        north west 2 17
pnbe north     west west 1 3
1 pnbe jp 10
2 jp xyz 5
1 pnbe jp 7
2 jp jp 3
```

Aakhri row ke hisaab se pnbe north ka hai. North ki booking 2 reject hai. Number 1 wali dono bookings north se west jaati hain, weight 10 + 7.

## Samasya samjho

- Register mein ek code ki kai rows ho sakti hain; sirf aakhri chalti hai.
- Dono counters ek hi booking number dobara use kar sakte hain.
- Booking ke dono sire milne chahiye.

> **Note:** bina saaf kiye register se merge ek booking ko do rows de deta hai.

## Hal tak pahuncho

### Example 1: ek station jo move hua

Register mein `ab east` hai aur baad mein `ab west`. `ab` se `ab` wali booking ek hi baar, west se west, ginni hai. Bina safai ke `src` ko do rows milti hain aur `dst` ko bhi do, to ek booking chaar lines ban jaati hai.

**Kyun ye example?** lookup table ka har duplicate facts ko har lookup par multiply karta hai.

### Brute force

Register se dictionary banao jisme baad ki row purani ko badal de, phir dono counters par chalo aur doosri dictionary mein jodo. Plain answer theek hai; pandas mein yahi kaam tables se hota hai.

### Optimal

Har code ki aakhri row rakho. Counters ko N ya S wale column aur naye index ke saath concat karo. Register ke columns ek baar `src` aur ek baar `dst` ke liye rename karo, aur do left merge lagao, jo bookings ka order rakhte hain. Khali zone matlab rejected booking. Baaki ko dono zones se group karo; `groupby` pairs ko sort kar deta hai.

## Code likho

Input padho, `zone_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((s + a + b) log(s + a + b)) hai aur extra space O(s + a + b) hai.

Aam galti: inner merge lena jo anjaan codes chhupa deta hai, ya `keep="last"` ke bina `drop_duplicates`.

**Pehle lookup table saaf karo, phir join, phir ginti.**
