## Samasya

**k letters ki saari teams dictionary order me ek-ek call par do, aur batao ki koi baaki hai ya nahi.**

```text
Input   Output
abcd    ab
2       yes
NHNNH   ac
        ad
        yes
```

ab se doosra letter c aur phir d par jaata hai. ad ke baad wo nahi badh sakta, to pehla letter badhta hai. Yahan sirf teen teams maangi gayin.

## Samasya samjho

- Team k letters ka set hai, alphabetical order me likha hua.
- `hasNext()` koi team kharch nahi karta.
- End ke baad har call `-` ya `no` hi deti rehti hai.

> **Note:** 26 students aur k = 13 se ek crore se zyada teams banti hain, par calls zyada se zyada 20000 hain.

## Hal tak pahuncho

### Example 1: paanch me se teen ki teams

abcde aur k = 3 lo. Indices 0 1 2 se shuru. Aakhri badhta hai: abd, abe. Ab wo limit 4 par hai, to beech wala badhta hai aur aakhri uske peeche: acd, ace, phir ade. Phir pehla badhta hai: bcd.

**Kyun ye example?** Isme teeno jagah badhti hui dikhti hain, aur ye bhi ki baad wali jagah reset kaise hoti hain.

### Brute force

Constructor me saari teams bana lo aur list par chalo. Har call sasti hai, par laakhon teams banana bahut zyada time aur memory leta hai.

### Optimal

k indices ko counter ki tarah chalao. Index `i` zyada se zyada `n - k + i` ho sakta hai. Limit se neeche wala sabse right index lo, 1 jodo, aur har baad wale index ko uske theek baad rakho. Ye step team dene ke turant baad karo, to `hasNext()` sirf ek flag hai.

## Code likho

Ek `DutyList` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-night-duty-team-turns-run]]

Time complexity O(k) a call hai aur extra space O(k) hai.

Aam galti: `hasNext()` me sirf pehla index check karna, jo teams baaki hone par bhi no kehta hai.

**Iterator ko sirf abhi ki state aur agli state ka niyam chahiye.**
