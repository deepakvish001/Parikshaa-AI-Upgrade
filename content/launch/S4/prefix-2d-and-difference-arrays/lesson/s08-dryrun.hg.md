Chalo ek chhota difference array haath se chalate hain. Ek book fair 6 din chalta hai. Volunteers 3 groups me naam likhwaate hain: din 2 se 4 par 3 log, din 1 se 3 par 2 log, aur din 4 se 6 par 5 log.

Program har group ko `d` me mark karta hai aur `d` print karta hai. Phir wo chalte jod ke saath `d` par chalta hai aur har din ke volunteers print karta hai.

2 cheezein dekho. Ek update `d` ke sirf 2 cells chhoota hai, uski range kitni bhi lambi ho. Aur aakhri group din 6 = `n` par khatam hota hai, to uska `-5` `d[7]` me jaata hai, extra cell me.

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| ant me d[i] | 2 | 3 | 0 | 3 | -3 | 0 | -5 |
| volunteers | 2 | 5 | 5 | 8 | 5 | 5 | - |

Din 4 jaancho: 3 aur 5 wale dono groups wahan hain, 3 + 5 = 8. Play dabane se pehle har update ke baad `d` ka andaaza lagao.
