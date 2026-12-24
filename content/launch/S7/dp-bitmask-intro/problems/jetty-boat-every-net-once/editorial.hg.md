## Samasya

**Jetty se shuru karke har jaal ek baar uthane ka sabse tez tareeka batao.**

```text
Input    Output
2        4
0 2 3
2 0 10
3 1 0
```

Jaal 1 jetty ke paas hai, par wahan se jaal 2 tak 10 lagte hain. Pehle jaal 2 aur phir jaal 1 jaane me sirf 4 lagta hai.

## Samasya samjho

- `t[a][b]` `a` se `b` ka samay hai, aur `t[b][a]` se alag ho sakta hai.
- Safar point 0 se shuru hota hai aur aakhri uthaye jaal par khatam.
- Har jaal theek ek baar uthta hai.

> **Note:** Zyada se zyada 14 jaal ke 16384 set hain, aur har ek ke 14 aakhri jaal ho sakte hain.

## Hal tak pahuncho

### Example 1: sasti pehli chhalang jo mehengi padti hai

2 jaal lo jisme t[0][1] = 5, t[0][2] = 6, t[1][2] = 9 aur t[2][1] = 2. Order 1, 2 me 5 + 9 = 14 lagta hai. Order 2, 1 me 6 + 2 = 8. Jawab 8 hai.

**Kyun ye example?** Kharab order me sabse paas wala jaal pehle aata hai, to dikhta hai ki greedy kyun fail hota hai.

### Brute force

Jaalon ke saare order aazmao. Chaudah jaalon ke karib 87 billion order hain, bahut slow.

### Optimal

Same jaalon wale aur same jaal par khatam hone wale do adhure raaste sirf samay me alag hain, to tez wala rakho. `dp[mask][last]` wahi samay hai. `dp[1 << i][i] = t[0][i + 1]` rakho. Har state se `mask` ke bahar wale kisi jaal par jao. Jawab poore set ki sabse chhoti `dp` value hai.

## Code likho

Input padho, `shortestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jetty-boat-every-net-once-run]]

Time complexity O(2^n · n^2) hai aur extra space O(2^n · n) hai.

Aam galti: jetty wapas aane ka samay jodna. Yahan naav aakhri jaal par hi rehti hai.

**Kuch hi points wale raaston me dekhe hue points ka set aur abhi ka point yaad rakho.**
