**Function `middleReport(time, mid, ahead, behind)` likho** jo teeno reference parameters bhare. `time` mein `n` runners ke times milliseconds mein hain, bina order ke (chhota matlab tez). `time` ko reorder kar sakte ho.

Times ko tez se dheeme tak places `0` se `n - 1` par socho. **Middle place** `(n - 1) / 2` hai, neeche round.

- `mid`: middle place wala time,
- `ahead`: usse pehle ki saari places ke `mid - t` ka sum,
- `behind`: uske baad ki saari places ke `t - mid` ka sum.

**Function `middleReport(time, mid, ahead, behind)` likho** jo teeno reference parameters bhare. `time` ko reorder kar sakte ho. Aas paas ka program times padhta hai aur numbers print karta hai.
