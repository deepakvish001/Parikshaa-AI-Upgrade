Ek hostel club carrom ka program train karta hai. Har raat ek aur version save hota hai, aur versions aapas mein khelte hain taaki pata chale sabse strong kaun hai. Sabse strong version **champion** hai: wahi agle version ko sikhata hai.

Version `0` 1000 ki rating se shuru karta hai aur champion hai. Phir har naye version $v = 1, 2, \ldots, V - 1$ ke liye ek round hota hai:

1. Version $v$ us rating ke saath judta hai jo champion ki **abhi** hai.
2. Round ke games khele jaate hain, sab **ek hi samay** par, bahut saare boards par. Agar $R_a$ aur $R_b$ round ki shuruaat ki ratings hain, to version $b$ ke saath game mein version $a$ se ummeed hai

$$E = \frac{1}{1 + 10^{(R_b - R_a) / 400}}$$

ki. Agar use sach mein $s$ mila (jeet par 1, draw par 0.5, haar par 0), to ye game $a$ ki rating mein $K \cdot (s - E)$ jodta hai aur $b$ se utna hi ghatata hai.

3. Round ke baad version $v$ champion ban jaata hai agar uski nayi rating champion ki nayi rating se **kam se kam** `gate` points upar ho. Agar farq zyada se zyada `1e-9` kam pade, to bhi chalega.

Ek version ek round mein kai games khel sakta hai, ek hi version ke saath bhi kai, aur **har game gina jaata hai**. Sab round ki shuruaat ki ratings use karte hain.

**`climb_ladder(sizes, games, K, gate)` likho.** `sizes` 1-D array hai jisme round 1 se `V - 1` tak ke games ki ginti hai. `games` ki shape `(n, 3)` hai: saare rounds ki rows `(a, b, r)` ek ke baad ek, jahan `r` half points mein `a` ka result hai: 2, 1 ya 0. Saare `V` versions ki aakhri ratings aur har round ke baad ka champion return karo.
