## Samasya

**Mela tay ginti ke turns ke baad khatam ho, to har jagah aur har turn ke liye sabse achha move nikaalo.**

```text
Input        Output
1            11.000000 14.000000
2 2 3 1.00   1 0
1 2 1        0 0
100 0        0 1
0 100
0 100
100 0
1 0
3 0
5 0
```

Ant ke paas thela 5 rupaye ke liye ghar jaata hai; shuru mein wo behtar jagah ke liye gate chhodta hai. Pehle totals 11 aur 14 hain.

## Samasya samjho

- Ek hi jagah ka sabse achha move turn ke saath badal sakta hai, isliye plan ek table hai, akeli row nahi.
- `crowd[t]` turn `t` ka hai, ginti shuruaat se.
- Closing value aakhri move ke ek turn baad aati hai, isliye us par bhi `gamma` lagta hai.

> **Note:** Ant tay ho to kuch bhi hamesha nahi badh sakta. Isiliye yahan `gamma` 1 ho sakta hai.

## Hal tak pahuncho

### Example 1: do jagahein, do turns

Rukne par gate 1 aur gali 4 deti hai, chalne par 0, gali mein band karne ka kharch 6, gamma 1. Aakhri turn: gate par rukne se 1 + 0 = 1. Gali mein rukne se 4 - 6 = -2 ya chalne se 0, isliye chalo. Pehla turn: gate par rukne se 1 + 1 = 2, gali mein rukne se 4 + 0 = 4.

**Kyun ye example?** Ek hi jagah, gali, ke do alag sabse achhe moves hain.

### Brute force

Shuruaat se khel ki har line par chalo: 6 moves aur 3 nateeje har turn mein, to ye 18 ki power T hai, T = 10 par bhi naamumkin. Har jagah aur turn ka jawab yaad rakhne se kaam banta hai, par saade loops phir bhi dheeme hain.

### Optimal

Aakhri turn ke baad totals closing values hain. Turn t ke baad ke totals pata hon to `crowd[t] * R + gamma * (P @ V)` turn t ke saare moves ka score ek saath deta hai. Har row ka maximum naya `V` hai, aur sabse chhota best column table ki row t hai. T products kaafi hain.

## Code likho

Input padho, `plan_until_close` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T * S^2 A) hai aur extra space O(S^2 A + T * S) hai.

Aam galti: Numbers ke tikne tak sweep karna aur poore din ek hi plan chalana. Band hone ka samay ho to wo plan bahut der tak bahar rehta hai.

**Ant tay ho to plan ant se shuru karo.**
