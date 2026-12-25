College track par `n` runners daud chuke hain. Unke times, milliseconds mein, lane sheet ke order mein likhe hain, speed ke order mein nahi. Chhota time matlab tez.

Socho ki times sabse tez se sabse dheeme tak line mein rakhe hain, places `0` se `n - 1` tak. **Middle place** hai `(n - 1) / 2`, neeche round karke.

Coach ko teen numbers chahiye:

- `mid`: middle place wala time,
- `ahead`: usse pehle ki saari places ke `mid - t` ka sum,
- `behind`: uske baad ki saari places ke `t - mid` ka sum.

**Function `middleReport(time, mid, ahead, behind)` likho** jo teeno reference parameters bhare. `time` ko reorder kar sakte ho. Aas paas ka program times padhta hai aur numbers print karta hai.
