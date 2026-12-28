## Samasya

**Har type ki hui date ko din ka number banao, aur day aur month tabhi palto jab zaroorat ho aur kaam bane.**

```text
Input       Output
1           4 36584 36517 -1 -1
5 1 30      1 2 73103
5 1 1900
1 3 2000
12 25 99
30 2 24
29 2 1900
```

Pehli do rows asli hain, teesri swapped hai, aur aakhri do hopeless hain, isliye sum 4 + 36584 + 36517 - 2 = 73103 hai.

## Samasya samjho

- 0 se 99 tak ka year `pivot` se poora hota hai; year 100 nahi hota, aur wo range ke bahar hai.
- Jo date dono tarah se asli hai use chhed-te nahi, kyunki behtar koi nahi jaanta.
- `-1` date nahi hai; wo row par nishaan hai ki koi insaan dekhe.

> **Note:** Month galat dikhe to palat dena kaafi nahi hai. Palti hui date bhi asli honi chahiye.

## Hal tak pahuncho

### Example 1: do late entries

2/14/3 lo, pivot 20. Year 2003 banta hai. Month 14 asli nahi, 14 February hai. Pehle ke years 103 · 365 + 25 = 37620 dete hain, January 31, aur day minus 1 yaani 13: jawab 37664 hai.

**Kyun ye example?** Isme sab kuch lagta hai: chhota year, swap aur pehle ke leap years.

### Brute force

Rows ko ek ek karke sambhalo. Sahi hai, par 10 million rows par Python loop ko kai second lagte hain.

### Optimal

Year column ko `where` se theek karo. `leap` mask banao aur month ki lambai ki table, jiske dono siron par 0 ho, taaki clip kiya hua bura month 0 lambai ka ho. (day, month) jaanchne wala helper do baar chalta hai. Final day aur month `where` se chuno, phir har year ke 365, pehle ke leap years, month se pehle ke din aur leap February ke baad ek aur din jodo. Hopeless rows ko ant mein -1 do.

## Code likho

Input padho, `fix_dates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · copies) hai aur extra space O(n · copies) hai.

Aam galti: Month ko bahut jaldi index bana dena. Month 45 program ko rok deta hai, aur month -3 chupchap table ke ant se koi month padh leta hai.

**Har row ke liye hisaab karo, phir masks ko tay karne do ki kaunse results ginte hain.**
