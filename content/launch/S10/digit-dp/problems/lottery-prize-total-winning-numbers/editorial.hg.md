## Samasya

**lo se hi tak un saare numbers ko jodo jinka digit sum m se divide hota hai, modulo 1000000007.**

```text
Input    Output
3 30 5   89
```

3 se 30 ke beech digit sum 5 se sirf 5, 14, 19, 23 aur 28 ka divide hota hai. Unka jod 89 hai.

## Samasya samjho

- Humein numbers ka jod chahiye, sirf ginti nahi.
- `upto(N)` tickets 0 se N tak ka jawab hai, to range `upto(hi) - upto(lo - 1)` hai.
- Modulo ke baad antar negative ho sakta hai, use theek karo.

> **Note:** 10^18 tak har number me zyada se zyada 19 digits hain, aur digit sum zyada se zyada 162.

## Hal tak pahuncho

### Example 1: 30 se neeche ke saare tickets

N = 30 aur m = 3 lo. Pehla digit 0 ho to endings 0 se 9 hain, winners 0, 3, 6, 9 jinka jod 18 hai. Pehla digit 1 ho to 12, 15, 18 aate hain, har ticket me front 10: 3 tickets, total 45. Pehla digit 2 ho to 21, 24, 27, total 72. Aakhir me 30 khud jeetta hai.

**Kyun ye example?** Isse dikhta hai ki har block ko endings ki ginti aur unka jod dono chahiye.

### Brute force

Range ka har number check karo. 10^18 numbers ke saath ye namumkin hai.

### Optimal

`count[r][t]` r free digits likhne ke un tareekon ki ginti hai jinka digit sum modulo m, t ho, aur `value[r][t]` un endings ki kul value. r-1 digits ke aage digit d lagane par har ending me `d*10^(r-1)` judta hai. Phir N ke digits par chalo. Har chhote digit ke liye block `front*10^r*count + value` hai. Aakhir me N jeetta ho to use bhi jodo.

## Code likho

Input padho, `prizeTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-prize-total-winning-nu-run]]

Time complexity O(19 · m · 10) hai aur extra space O(19 · m) hai.

Aam galti: winners ko sirf ginna aur bhoolna ki har ek ka inaam alag hai.

**Jab digit DP me values jodni hon, to sum ke saath count bhi le chalo.**
