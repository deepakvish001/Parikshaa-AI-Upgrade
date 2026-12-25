## Samasya

**Stay kitni lambi thi, ghanton mein aur calendar dates mein?**

```text
Input                               Output
2                                   2026-03-11 Wed 0d 11h 30m 1 0
10/03/2026 22:00 11/03/2026 09:30   INVALID
29/02/2026 10:00 02/03/2026 10:00
```

Pehla patient 11 ghante 30 minute ruka, ek midnight aayi aur koi Sunday nahi. Doosri line mein 29 February 2026 hai, jo hoti hi nahi.

## Samasya samjho

- `timedelta` 24 ghante wale poore din ginta hai.
- Nights date badalne ko ginti hain, isliye poore dinon se zyada ho sakti hain.

> **Note:** Jo date calendar mein nahi hai uske liye strptime `ValueError` deta hai.

## Hal tak pahuncho

### Example 1: chhoti raat wali stay

01/06/2026 23:00 se 02/06/2026 01:00 lo. Fark 0 din aur 7200 seconds hai, yaani 0d 2h 0m. Dono dates mein ek ka fark hai, to ek night. Dono weekday hain, to koi Sunday nahi.

**Kyun ye example?** ye dikhata hai ki din ginne ke do tareeke alag jawab dete hain.

### Brute force

Pehli date se aakhri tak `timedelta(days=1)` se chalo aur har date ka weekday dekho. Sau saal mein ek stay ke liye lagbhag 36500 steps, dheema par seedha.

### Optimal

Dono strings ko ek hi format se parse karo, galat ya ulta pair reject karo, aur ghatao. Ghante aur minute ke liye `.seconds` par `divmod` lagao. Day number 7, 14, 21 aur aage Sunday hote hain, isliye do dates ke beech Sundays `end // 7 - (start - 1) // 7` hain. Aakhir mein `strftime` date aur weekday likhta hai.

## Code likho

Input padho, `slip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `gap.days` ko nights maan lena, jisse chhoti stay ka midnight chhoot jaata hai.

**Ghante date-time se aate hain, calendar din dates se.**
