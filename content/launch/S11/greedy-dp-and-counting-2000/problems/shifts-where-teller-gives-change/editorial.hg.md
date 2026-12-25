## Samasya

**Wo customer blocks gino jinme sabko poora chhutta mil sake, khaali drawer se shuru karke.**

```text
Input              Output
5                  8
50 100 50 50 200
```

Customer 1 se drawer aakhir tak chalta hai; baaki starts jaldi rukte hain, kul 8 good shifts.

## Samasya samjho

- `100` wale ko ek `50` wapas chahiye.
- `200` wale ko `100 + 50`, ya teen `50`.
- Chhutta sirf usi shift ke pehle wale customers se aata hai.

> **Note:** `100` ka note pehle dena kabhi bura nahi, kyunki wo sirf `200` wale ke kaam aata hai.

## Hal tak pahuncho

### Example 1: bina 100 note wala 200

50, 50, 50, 200, 50 lo. Teen customers ke baad teen `50` hain. `200` wale ko `100` nahi milta, to teeno chale jaate hain. Aakhri customer exact deta hai, ek `50` bachta hai. Paanchon prefix theek hain.

**Kyun ye example?** Ye wo case hai jahan ek `200` do extra `50` leta hai.

### Brute force

Har start se simulate karo. 60000 customers par karib 2 billion steps.

### Optimal

`A` yaani 50 ki ginti minus baaki, aur `B` yaani 200 minus 100, dono shift ke start se. `200` wale ko `100` tabhi nahi milta jab `B` 0 ke upar naya high banaye. To drawer me `A(t) − 2·max(0, max B)` notes 50 ke hain. Jab tak ye 0 se neeche na jaaye, shift good hai. Prefix sums me: `l` se `t` tak har `s` ke liye `A[t] − 2·B[s] ≥ A[l] − 2·B[l]`. Segment tree node sabse bada `B`, sabse chhota `A` aur `s ≤ t` wala sabse chhota `A[t] − 2·B[s]` rakhta hai. `l` se right chalo jab tak koi node shart na tode.

## Code likho

Input padho, `goodShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shifts-where-teller-gives-chan-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: window ka end sirf aage badhana. Pehla customer hatane se good shift kharab ho sakti hai.

**Tay greedy ko aksar prefix sums ki shart me likha ja sakta hai, aur phir tez dhoondha ja sakta hai.**
