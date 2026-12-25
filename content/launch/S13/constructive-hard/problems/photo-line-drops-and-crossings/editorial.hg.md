## Samasya

**Ranks 1 se n ko aise kram me rakho ki theek d drops aur k crossed pairs hon.**

```text
Input   Output
6 2 7   2 5 3 6 1 4
```

Line `2 5 3 6 1 4` 5 ke baad aur 6 ke baad girti hai. Player 5 ke 3 crossed pairs hain, player 6 ke 2, aur players 2 aur 3 ka player 1 ke saath: 7 pairs.

## Samasya samjho

- Sabse bada `k` karib 5 billion hai, isliye sums ko 64 bits chahiye.
- Har drop ek crossed pair bhi hai, par ulta sahi nahi.

> **Note:** `0 <= e[j] <= j` wali har list theek ek line ki hoti hai. Isliye hum line ki jagah counts bana sakte hain.

## Hal tak pahuncho

### Example 1: n = 4, d = 1, k = 3

Peeche se padho. Rise ko beech me rakho: `e[1] < e[2]`, baaki nahi badhte. Sabse chhote counts `0 0 1 0` hain, sabse bade `0 0 2 2`. `t = 1` se `0 0 2 1` milta hai, sum 3. To aage se counts 1, 2, 0, 0 hain, aur line `2 4 1 3` hai.

**Kyun ye example?** Isme sabse chhoti row, sabse badi row aur beech ki ek row dikhti hai.

### Brute force

Saare kram try karo aur gino. 12 players par hi ye namumkin hai.

### Optimal

`e[j]` right me khade chhote ranks ki ginti hai, peeche se padhi hui. Uska sum `k` hai, aur drop ek rise `e[j] < e[j + 1]` hai. Rises tay karo. Sabse chhoti row `low` kisi jagah se theek pehle ke rises ginti hai. Sabse badi row `high` rise ke turant baad `j` hoti hai aur baaki jagah same rehti hai. Agar rises barabar faile hon, to `d` rises wali saari rows me `low` ka sum sabse chhota aur `high` ka sabse bada hai. Isliye is range ke bahar `k` ka jawab -1 hai. Har `t` ke liye row `min(high, low + t)` me wahi rises hain. Sabse bada `t` lo jiska sum zyada se zyada `k` ho. Phir ek ek count ko 1 se badhao, badi values pehle aur barabar values line ke peeche se. Koi rise na tootta hai na banta hai. Aakhir me Fenwick tree se har rank chuno.

## Code likho

Input padho, `photoLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:photo-line-drops-and-crossings-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar counts ko galat kram me badhana. Isse ek extra drop ban jaata hai.

**Same shape wale do sahi extremes ko ek clamp jod sakta hai jo ek ek karke badhta hai.**
