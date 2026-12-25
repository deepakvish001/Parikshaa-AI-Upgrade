## Samasya

**Khole gaye crates ke aise sets gino jinme har band crate ka tag sahi ho.**

```text
Input     Output
4         7
0 1 1 2
```

Shuru me 1 tareeka hai. Crate 1 (tag 0) khul bhi sakta hai aur band bhi ja sakta hai, to 2. Crate 2 (tag 1) dono me khulta hai aur us 1 tareeke me band bhi ja sakta hai jisme 1 crate khula hai, to 3. Aakhri do crates se 5 aur phir 7.

## Samasya samjho

- `tags[i]` sirf crate `i` se pehle khole gaye crates ki baat karta hai.
- Khula crate azaad hai, isliye sab kholna hamesha chalta hai.
- Tareeke alag sets hain, alag order nahi.

> **Note:** Beete faislon me se aage sirf ye matter karta hai ki kitne crates khule.

## Hal tak pahuncho

### Example 1: ek tag jo sirf ek history par sahi hai

Tags 0, 0 lo. Crate 1 se pehle kuch khula nahi, to wo khul bhi sakta hai aur band bhi ja sakta hai. Crate 2 hamesha khul sakta hai, par band tabhi ja sakta hai jab crate 1 bhi band gaya ho. To khule sets {1, 2}, {2} aur khali set hain: 3 tareeke.

**Kyun ye example?** Isse dikhta hai ki tag kuch histories par sahi aur kuch par galat hota hai, isliye histories alag ginni padti hain.

### Brute force

Saare 2^n sets try karo aur check karo. n = 100000 par ye namumkin hai. Crate aur khule crates ki ginti wali table O(n^2) hai, wo bhi bahut slow.

### Optimal

ways[c] un histories ki ginti ho jinme c crates khule. Naya crate har history me khulta hai, yaani ways[c] ways[c+1] ban jaata hai. Jin me c tag ke barabar hai wo use band bhi bhej sakti hain, to ways[tag] bhi bana rehta hai. Row ko lagbhag 2n length ke array me rakho aur har crate par row ka start ek peeche karo: shift muft me ho gaya. Phir purani value ek cell me jodo. Total theek utna hi badhta hai, to use alag rakho.

## Code likho

Input padho, `countWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crates-waved-through-on-true-t-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: cell me jodne ki jagah value badal dena. Us cell me kholkar pahunchi histories pehle se hain.

**Jab poori row khiske, to data nahi index khiskao.**
