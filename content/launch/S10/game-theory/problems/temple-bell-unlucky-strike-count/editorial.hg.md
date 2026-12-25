## Samasya

**Har din ke liye sabse chhoti jeetne wali strike ginti nikaalo, ya 0.**

```text
Input   Output
5 2 4   5
7       0
10      4
14      1
1
```

k = 5 aur m = 2 me losing gintiyan wo hain jinka 8 se remainder 0 ya 2 hai.

## Samasya samjho

- Har din alag solve hota hai.
- Theek `m` strikes kabhi allowed nahi.
- Jawab strikes ki ginti hai, bachne wali ginti nahi.

> **Note:** n itna bada hai ki koi table wahan tak nahi pahunch sakti.

## Hal tak pahuncho

### Example 1: neeche ke paas ek gap

k = 4 aur m = 1 lo, to strikes 2, 3 ya 4 hain. Gintiyan 0 aur 1 losing hain. 2, 3, 4 aur 5 se 0 ya 1 tak pahunch sakte hain. 6 se sirf 4, 3 ya 2 milte hain, sab winning, to wo losing hai. Period 6 hai.

**Kyun ye example?** Ek strike ginti hatane se doosra losing remainder ban jaata hai.

### Brute force

n tak ki table har ginti se har strike try karti hai. n 10^15 tak ho to wo store bhi nahi hoti.

### Optimal

Chhote k aur m ke liye table print karo to pattern saaf dikhta hai. Jab 2m, k se zyada nahi, losing gintiyan wo hain jinka k + m + 1 se remainder 0 ya m hai. Jab m bada ho, tab m se remainder 0 wali gintiyan losing hain, yaani gap m - 1 ki limit jaisa kaam karta hai. Har din remainder r lo. Agar wo losing hai to jawab 0. Warna har losing remainder tak 1 se k ke beech ki strike se pahunchne ki koshish karo jo m na ho, aur sabse chhoti rakho.

## Code likho

Input padho, `smallestStrike` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-bell-unlucky-strike-cou-run]]

Time complexity O(1) per day hai aur extra space O(1) hai.

Aam galti: remainder m par utarna jab uske liye theek m strikes chahiye.

**Game bahut bada ho to chhote solve karo aur pattern padho.**
