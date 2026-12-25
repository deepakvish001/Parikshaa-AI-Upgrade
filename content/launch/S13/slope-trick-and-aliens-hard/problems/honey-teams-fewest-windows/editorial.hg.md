## Samasya

**`width` bagal wali hives ke sabse kam groups nikaalo jinme milkar kam se kam `need` kg ho.**

```text
Input           Output
7 2 27          2
1 9 9 1 5 5 1
```

Sabse achha akela group 9 + 9 = 18 hai, 27 se kam. 5 + 5 jodne par 28 milta hai, to 2 teams kaafi hain.

## Samasya samjho

- `f(k)` theek `k` teams ka sabse zyada honey hai.
- `k` badhne par `f` kabhi girta nahi, isliye hume `f(k) ≥ need` wala pehla `k` chahiye.
- Agar sabse bada `f(k)` bhi `need` se kam ho, to `-1` print karo.

> **Note:** Same width zaroori hai. Alag widths wale groups me gain phir se badh sakta hai.

## Hal tak pahuncho

### Example 1: barabari me chaar hives

Hives 3, 3, 3, 3, width 1 aur need 8. Fee 4 par koi kaam nahi karta. Fee 3 par 0 se 4 tak har ginti ka score 0 hai. Is line par `f(k) = 0 + 3k`, to 8 kg ke liye `ceil(8 / 3) = 3` teams chahiye.

**Kyun ye example?** Ek hi fee saari gintiyan ek saath cover karti hai. Plan se ginti padhne par 4 ya 0 milta hai, dono galat.

### Brute force

Teams ki har ginti ke liye best values ki ek row. 100000 hives aur width 1 par ye 10 billion steps hain.

### Optimal

`k` aur `k + 2` teams wale plans lo. Same width wale groups ko aisi jagah kaata ja sakta hai jahan dono plans apni tails badal lein, aur `k + 1` teams ke do plans ban jaate hain. Isliye gain kabhi nahi badhta. Ab har team par fee lagao aur ek simple DP chalao. Sabse badi fee binary search karo jiska plan, barabari me sabse zyada teams ke saath, `need` laata hai. Us fee par barabar saari gintiyan ek line par hain, to ek division jawab deta hai.

## Code likho

Input padho, `fewestTeams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:honey-teams-fewest-windows-run]]

Time complexity O(n log(width · max kilos)) hai aur extra space O(n) hai.

Aam galti: wahi ginti print karna jo DP ne use ki. Barabari me wo line ka sirf ek sira hai.

**Fee sahi line dhundti hai; line par point tum khud nikaalte ho.**
