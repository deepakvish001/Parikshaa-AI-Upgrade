## Samasya

**Theek `k` cases apne kam se kam paise se chalao.**

```text
Input   Output
4 2     4
5 1
3 4
6 5
9 2
```

Case `(3, 4)` ko 3 chahiye aur wo ek rupaya zyada chhodta hai. Uske baad fee 5 wala case tab chal jaata hai jab 4 se shuru kiya ho.

## Samasya samjho

- Case shuru hone se pehle fee haath me honi chahiye.
- Wapsi case band hone ke baad hi aati hai.
- Kaunse `k` cases aur kis kram me, ye tum chunte ho.

> **Note:** Fee se kam lautane wala case bhi `k` me ek ginta hai.

## Hal tak pahuncho

### Example 1: ek faayde wala aur do nuksaan wale cases

Cases `(2, 5)`, `(8, 6)`, `(7, 1)` lo, `k = 3`. Pehle `(2, 5)`, jo 3 jodta hai. Phir `(8, 6)`, jo 2 ghatata hai, aur aakhir me `(7, 1)`. Zaroorat 2, phir `8 - 3 = 5`, phir `7 - 3 + 2 = 6`. To `S = 6`.

**Kyun ye example?** Isse kram dikhta hai: pehle faayda, phir wo nuksaan jo sabse zyada wapas deta hai.

### Brute force

`k` cases ka har sequence try karo. 3000 cases par ye kabhi khatam nahi hoga.

### Optimal

Chune hue set me faayde wale cases pehle chalao, fee badhte kram me, kyunki har ek paisa badhata hi hai. Nuksaan wale baad me, wapsi ghatte kram me, jo padosiyon ko swap karke saabit hota hai. To ek hi global kram har set par chalta hai. Is kram ke tail ko kam se kam kuch paisa `x` chahiye. Case `i` aage lagane par `max(f[i], x + f[i] - g[i])` chahiye. Ye `x` ke saath badhta hai, to har lambai ke liye sirf sabse chhota `x` kaafi hai. Kram par peeche se `dp[j]` chalao.

## Code likho

Input padho, `smallestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-own-money-for-k-cases-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: aage ki taraf chalkar ek hi number rakhna. Aage chalne par zaroori paisa aur net faayda dono chahiye.

**Swap argument se kram ek baar tay karo, phir DP aakhir se chalao, jahan ek number kaafi hai.**
