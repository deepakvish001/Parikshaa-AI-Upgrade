**`scaleReport(readings)` likho.** Ye weighing scale ki readings ke baare mein teen numbers ka array return karta hai:

1. kitni readings `NaN` hain;
2. kitni readings `-0` hain (saada `0` nahi ginte);
3. display kitni baar badla: aise positions `i ≥ 1` ki ginti jahan `readings[i]` aur `readings[i - 1]` same value nahi hain.

Yahan "same value" ka matlab: `NaN` aur `NaN` same hain, aur `-0` aur `0` same **nahi** hain.

Function ke aas paas ka program input ke har word ko number banata hai aur tumhare teen numbers print karta hai.
