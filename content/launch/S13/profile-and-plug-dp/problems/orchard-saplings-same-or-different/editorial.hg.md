## Samasya

**`k` kismon ke saath wo tarike gino jo neighbours ke beech ka har sign maante hain.**

```text
Input   Output
2 3 3   24
!.
=!
.!=
```

Yahan `.` ke alawa baaki signs koi cycle nahi banate. Ek pit ke 3 tarike hain, `=` se jude pits kuch nahi jodte, aur teeno `!` signs me se har ek 2 se multiply karta hai. Isliye 24.

## Samasya samjho

- `=` aur `!` niyam hain, aur `.` free hai.
- `k` pits ki ginti se bada bhi ho sakta hai, ya sirf 1 bhi.
- Signs aapas me takraayein to ginti `0` hai.

> **Note:** Pehle `k` ka modulo 10^9 + 7 lo, kyunki 10^18 ke saath ka product 64 bits me nahi aata.

## Hal tak pahuncho

### Example 1: chaar `!` signs ka ek square

k ko 3 lo, 2 rows aur 2 columns. Upar wali row me do alag kismein hain: 3 · 2 = 6 tarike. Neeche left wala pit top right wali kism dohra sakta hai: tab aakhri pit ke 2 tarike hain. Ya wo teesri kism leta hai: tab aakhri pit ka 1 tarika hai. Kul 6 · (2 + 1) = 18.

**Kyun ye example?** Aakhri pit is par depend karta hai ki border ke do pits same hain ya nahi, unki kism par nahi.

### Brute force

Har pit ke liye tay karo ki pehle ke kaunse pits me same kism hai. 20 pits me hi 10^13 se zyada patterns ban jaate hain.

### Optimal

Saari kismein ek jaisa role nibhaati hain. Isliye border ko sirf labels chahiye jo batayein ki kaunse pits same hain. Naya pit border ka koi label leta hai, ya aisi kism jo wahan nahi hai, `k - d` tarikon se. Left aur upar ka sign check karo. Jis pit ka neeche wala sign `.` hai use bhool jao, kyunki use koi nahi poochega. Labels ko pehli baar aane ke kram me naam do aur same states ko jodo.

## Code likho

Input padho, `plantingWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orchard-saplings-same-or-diffe-run]]

Time complexity O(n · m · B · m), B ≤ 877 is the number of patterns of 7 pits hai aur extra space O(B) hai.

Aam galti: har `!` ke liye `k - 1` se multiply karna. Cycle par ye galat hai.

**Jab colours ek jaise hon, to pattern store karo, colours nahi.**
