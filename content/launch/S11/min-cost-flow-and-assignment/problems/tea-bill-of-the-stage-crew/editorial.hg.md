## Samasya

**Har hand ko ek stage par bhejo taaki travel aur chai ka total sabse chhota ho.**

```text
Input   Output
4 2     41
3 10
1 0
0 0
2 -1
5 1
```

Stage 1 par hand 1, 2 aur 3 aur stage 2 par hand 4. Travel 4 aur chai 37, to total 41.

## Samasya samjho

- `d[i][j]` ek baar dena padta hai agar hand i stage j par jaaye.
- Stage ki chai sirf is par depend karti hai ki wahan kitne hands hain, kaun hain is par nahi.
- Ek bhi hand ke liye koi allowed stage na ho to poora jawab -1 hai.

> **Note:** Edge ki har unit ki cost tay hoti hai, isliye k squared wala bill ek edge par nahi baith sakta. Use tukdon me kaatna padta hai.

## Hal tak pahuncho

### Example 1: do hands, do stages

Rates 5 aur 5 lo aur travel rows 0, 1 aur 0, 100. Akela hand 1 stage 1 ko 5 me leta hai. Ab hand 2 stage 1 par 15 ya stage 2 par 105 dega. Hand 1 ko stage 2 par bhejna 6 ka padta hai aur stage 1 hand 2 ke liye khali hota hai, total 20 ki jagah 11.

**Kyun ye example?** Pehla choice sabse achha laga tha aur baad me palatna pada. Flow network apni reverse edges se choices palat deta hai.

### Brute force

Har hand ke liye har allowed stage try karo aur har plan ka daam nikaalo. Ye 20 ki power 80 tak plans hain.

### Optimal

Stage j par k-wa aadmi bill me `c[j] * (2k - 1)` jodta hai. Stage j se sink tak har k ke liye ek edge do, isi cost aur capacity 1 ke saath. Cost k ke saath badhti hai, to sabse sasta flow pehle wali edges pehle leta hai, isliye daam sahi aata hai. Source ko hands se aur hands ko allowed stages se jodo. n units ek ek sabse saste path se bhejo. Kisi unit ko path na mile to -1 print karo.

## Code likho

Input padho, `cheapestCrew` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-bill-of-the-stage-crew-run]]

Time complexity O(n² · m · n) in the worst case hai aur extra space O(n · m) hai.

Aam galti: hands ko ek ek karke us waqt ke best daam par rakhna aur phir kabhi na hilana.

**Badhti hui marginal cost capacity 1 wali kai parallel edges ban jaati hai.**
