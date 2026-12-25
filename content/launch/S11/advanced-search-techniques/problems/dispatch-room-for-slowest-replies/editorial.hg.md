## Samasya

**Wo kilometre chuno jahan k sabse slow reply times ka sum sabse chhota ho.**

```text
Input   Output
3 1     2 4
0 2 0
6 1 0
2 1 0
```

`k = 1` me sirf sabse slow reply ginti hai. Station 1 ka weight 2 hai aur station 2 kilometre 6 par hai. Unke reply times `2x` aur `6 - x`, `x = 2` par barabar hote hain.

## Samasya samjho

- `p`, `w` aur `c` har station ki jagah, seconds per kilometre aur fixed delay batate hain.
- `k` batata hai ki kitne sabse slow replies jodne hain.
- Flat bottom par sabse chhota `x` print hota hai.

> **Note:** Saare stations ke bahar jaane par score kabhi kam nahi hota, isliye sirf unke beech search karo.

## Hal tak pahuncho

### Example 1: do barabar stations

Stations 0 aur 8 par, weight 1, koi delay nahi, `k = 2`. 0 se 8 tak har `x` par score `x + (8 - x) = 8` hai. Sabse chhota `x` 0 hai.

**Kyun ye example?** Bottom flat hai, to dikhta hai ki tie me search baayein kyun jaani chahiye.

### Brute force

Har kilometre par score nikaalo. Highway 2000000 km lamba ho sakta hai aur har score me 40000 numbers sort hote hain, bahut slow.

### Optimal

Har reply time `x` me convex hai. `k` sabse bade ka sum, `k` stations ke saare groups ke totals ka maximum hai, aur convex functions ka maximum convex hota hai. Isliye `score(m + 1) - score(m)` sirf badhta hai. Pehla `m` binary search karo jahan ye difference negative na ho.

## Code likho

Input padho, `bestDispatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dispatch-room-for-slowest-repl-run]]

Time complexity O(n log n · log R) hai aur extra space O(n) hai.

Aam galti: sirf station wale kilometre try karna. Minimum aksar wahan hota hai jahan do reply lines cross karti hain.

**Convex ka top-k convex hai, aur integers par convex ka matlab slope par binary search.**
