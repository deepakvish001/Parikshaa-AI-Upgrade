## Samasya

**Har family size ke liye wo aakhri moment batao jab tak kaafi padosi chairs khali hain.**

```text
Input     Output
7 4 4     4 2 0 -1
4 2 6 1
1 3 4 8
```

Khali blocks aise ghatte hain: 7, 3, 3, 1, 1. 1 ki family chaaron arrivals ke baad bhi fit hai, 4 ki family sirf pehle arrival se pehle.

## Samasya samjho

- Time `t` ka matlab hai pehle `t` passengers baith chuke hain.
- Chair dobara khali nahi hoti, isliye sabse lamba block time ke saath kabhi nahi badhta.
- `n` se badi family ko `-1` milta hai.

> **Note:** Families sirf poochhti hain. Family ka koi baithta nahi, isliye saare sawaal ek hi history dekhte hain.

## Hal tak pahuncho

### Example 1: 6 chairs ki bench

6 chairs lo aur arrivals chair 3 par, phir 5 par. Shuru me sabse lamba block 6 hai. Chair 3 ke baad 3 hai, chairs 4 se 6. Chair 5 ke baad 2 hai. 3 ki family ka jawab 1 hai.

**Kyun ye example?** Sabse lamba block apni jagah badalta hai, isliye bench ki ek side dekhna kaafi nahi.

### Brute force

Har family ke liye logon ko ek-ek karke bithao aur bench scan karo. Asli limits par ye ek billion se bahut zyada steps hai.

### Optimal

`best[t]` nikalo, yaani `t` arrivals ke baad sabse lamba khali block. Block todna mushkil hai par jodna aasaan, isliye aakhri bench se ulta chalo. Har khali block ki length uski dono end chairs par rakho. Chair khali karne par left block, chair aur right block constant time me jud jaate hain. `best` `t` ke saath kabhi nahi badhta, to binary search se har jawab milta hai.

## Code likho

Input padho, `lastMoment` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gate-chairs-family-side-by-sid-run]]

Time complexity O(n + q log k) hai aur extra space O(n + k) hai.

Aam galti: bench ke end se lage khali block ko bhool jaana, ya aakhri sahi time ki jagah pehla galat time print karna.

**Jab todna mushkil aur jodna aasaan ho, to time ko ulta chalao.**
