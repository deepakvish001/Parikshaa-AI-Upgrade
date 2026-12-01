Chalo first true aur last true haath se chalaate hain. Chennai ke ek cinema me 11 booked seat rows hain, sorted: `3 5 5 8 8 8 8 11 14 14 20`, indices 0 se 10 par. Row 8 4 baar aati hai. **8 ka block kahan shuru hota hai, aur kahan khatam?**

| search | lo | hi | mid | a[mid] | ok? | move |
|---|---|---|---|---|---|---|
| first `a[i] >= 8` | 0 | 10 | 5 | 8 | haan | ans = 5, hi = 4 |
| first `a[i] >= 8` | 0 | 4 | 2 | 5 | nahi | lo = 3 |
| first `a[i] >= 8` | 3 | 4 | 3 | 8 | haan | ans = 3, hi = 2 |
| last `a[i] <= 8` | 0 | 10 | 5 | 8 | haan | ans = 5, lo = 6 |
| last `a[i] <= 8` | 6 | 10 | 8 | 14 | nahi | hi = 7 |
| last `a[i] <= 8` | 6 | 7 | 6 | 8 | haan | ans = 6, lo = 7 |
| last `a[i] <= 8` | 7 | 7 | 7 | 11 | nahi | hi = 6 |

Table me 3 cheezein dekho.

- **Match search ko nahi rokta.** Dono searches pehle probe par index 5 wale 8 par padte hain. Purana template 5 lauta deta. Yahan 5 sirf ab tak ka sabse achha jawab hai, aur search baayen (first ke liye) ya daayen (last ke liye) chalta rehta hai.
- **ans aur lo milte hain.** Pehla search `lo = 3`, `hi = 2` aur `ans = 3` par khatam hota hai. Aakhri search `lo = 7`, `hi = 6` aur `ans = 6` par khatam hota hai, jo `hi` hai. Ye first true wale section ka invariant kaam karte hue hai.
- **Har cell padhi nahi jaati.** Index 4 kabhi probe nahi hota, phir bhi hum jaante hain usme 8 hai: wo sorted array me 8 wali 2 cells ke beech hai. Ginti 6 − 3 + 1 = 4 hai.

Dry-run program har probe ki 1 line aur har result ki 1 line print karta hai. Player me chamakti cell `mid` hai, fiki cells `[lo, hi]` ke bahar hain, aur tick wali cells jawab hain. Play dabane se pehle table ke aakhri 3 columns dhak do aur khud bharo.
