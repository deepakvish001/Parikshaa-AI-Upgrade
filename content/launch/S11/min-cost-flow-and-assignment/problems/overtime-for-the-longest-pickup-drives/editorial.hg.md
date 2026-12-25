## Samasya

**Drivers aur actors aise jodo ki k sabse lambi drives ka jod sabse chhota ho.**

```text
Input   Output
3 2     10
4 9 9
9 6 9
9 9 2
```

Drives 4, 6 aur 2 wale plan me 6 + 4 = 10 lagta hai, aur koi plan kam nahi deta.

## Samasya samjho

- Sirf k sabse lambi drives ka paisa lagta hai, aur wo kaunsi hain ye poore plan par hai.
- k = n par ye aam assignment hai.
- k = 1 par ye sabse chhoti possible longest drive hai.

> **Note:** k sabse badi numbers ka jod har jodi ki ek cost se nahi likha ja sakta, par ek threshold se ho jaata hai.

## Hal tak pahuncho

### Example 1: chaar numbers par trick

Drives 8, 5, 3, 1 aur k = 2 lo, top jod 13. Limit 5 par value 2 * 5 + 3 = 13. Limit 3 par 6 + 5 + 2 = 13. Limit 8 par 16 aur limit 0 par 17. Sabse chhoti value theek top jod hai.

**Kyun ye example?** Ye dikhata hai ki saari limits ka minimum k sabse badon ke jod ke barabar hai.

### Brute force

Har matching try karo aur uski k sabse lambi drives jodo. Tees drivers par matchings bahut zyada hain.

### Optimal

Kisi bhi numbers ke liye k sabse badon ka jod, T par k * T plus max(0, x - T) ke total ka sabse chhota value hai. Minimum T par k-wi sabse badi number ke barabar milta hai. Plans aur T ke dono minimum aapas me badal lo: tay T ke liye best plan max(0, t - T) costs wala aam assignment hai. Sirf T = 0 aur table ki values chahiye.

## Code likho

Input padho, `leastOvertime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:overtime-for-the-longest-picku-run]]

Time complexity O(V · n³), V the number of different times hai aur extra space O(n²) hai.

Aam galti: sabse chhote total wala plan lena, ya pehle longest drive ko sabse chhota karna.

**k sabse badon ka jod ek threshold plus aam assignment ban jaata hai.**
