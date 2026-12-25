## Samasya

**Tractors ko kam se kam `k` wali teams me baanto aur sabse kam kul kharch do.**

```text
Input            Output
5 2 10           25
30 12 14 31 13
```

Sort karne par values 12, 13, 14, 30, 31 hain. Cut 14 aur 30 ke beech lagta hai, yaani `14 + 11 = 25`.

## Samasya samjho

- Team koi bhi kam se kam `k` tractors ka set hai, sirf input ke padosi nahi.
- Kharch me team ka sirf sabse kamzor aur sabse taakatwar tractor matter karta hai.
- Fee 0 ho to chhoti teams sasti hain, aur badi fee ho to badi teams.

> **Note:** Ye mat maano ki team ko kabhi `2k` ya zyada tractors nahi chahiye: badi fee par ek badi team jeetti hai.

## Hal tak pahuncho

### Example 1: aisa gap jiske liye doosri fee dena faayde ka hai

1, 2, 10, 11 lo, `k = 2` aur fee 5. Ek team `5 + 100` ki. Do teams `6 + 6 = 12` ki.

**Kyun ye example?** Ek team ke andar 8 ka gap ek aur fee se kahin mehenga hai.

### Brute force

Teams ke saare sambhav tarike try karo. Tarike `2^n` se bhi tez badhte hain, to ye sirf 12 ke aas paas tractors par chalta hai. Sort ke baad saare cuts wala DP bhi `O(n^2)` hai.

### Optimal

Horsepower sort karo. Agar do teams overlap karti hain ya ek doosri ke andar hai, to usi size par sabse chhote tractor ek ko aur baaki doosri ko de do: dono ranges ka kharch kabhi badhta nahi. To teams blocks hain. Phir `j ≤ i - k` ke liye `dp[i] = fee + min(dp[j] + (a[i] - a[j+1])^2)`. Khol kar likho to `j` wala term `a[i]` me ek line hai jiski slope `-2 a[j+1]` hai. Slopes girti hain aur queries badhti hain, to deque me kaam ki lines rehti hain. Line `j` tab judti hai jab `i`, `j + k` tak pahunche, aur tabhi jab `j` khud bant sake, yaani `j = 0` ya `j ≥ k`.

## Code likho

Input padho, `teamCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tractor-teams-idle-diesel-bill-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Crossing ko 64 bit ya `double` me milana. Product karib 10^27 tak jaate hain.

**Pehle sort karo, saabit karo ki groups blocks hain, phir cut wala DP sirf lines ka set hai.**
