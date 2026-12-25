## Samasya

**Wo pehla din batao jiske baad kisi strongly connected group me kam se kam `k` gaon hon.**

```text
Input   Output
5 9 3   6
1 2
2 3
4 5
5 4
3 4
3 1
2 1
5 1
1 4
```

Day 5 par sabse bade circle me 2 gaon hain. Day 6 par raasta 3 se 1 loop 1, 2, 3 band karta hai, to jawab 6 hai.

## Samasya samjho

- Raaste input ke order me khulte hain, to day `i` matlab pehle `i` raaste.
- Circle matlab strongly connected group.
- Jawab `-1` matlab saare `m` raaste bhi kaafi nahi.

> **Note:** Circle ka ek simple loop hona zaroori nahi. Ek saanjhe gaon wale do loops saath gine jaate hain.

## Hal tak pahuncho

### Example 1: do loops jo der se judte hain

`k = 4` lo. Raaste order me: 1 se 2, 2 se 1, 3 se 4, 4 se 3, 2 se 3, 4 se 1. Day 4 ke baad size 2 ke do circle hain. Day 5 unhe sirf ek taraf jodta hai. Day 6 wapsi ka raasta deta hai, aur saare 4 gaon ek circle ban jaate hain. Jawab 6 hai.

**Kyun ye example?** Do chhote circle tab tak ek bada circle nahi bante jab tak dono taraf raasta na ho.

### Brute force

Har din ek raasta kholo aur circles dobara nikaalo. Ye 70000 gaon aur raaston par 40000 runs hain, karib 3 billion steps.

### Optimal

Raasta jodne se koi walk khatam nahi hoti, to sabse bada circle din ke saath sirf badhta hai. Isliye "`k` wala circle hai" kuch din false rehta hai aur phir hamesha true. Pehla true din binary search se dhoondo, range 1 se `m + 1`, jahan `m + 1` matlab kabhi nahi. Day `d` test karne ke liye pehle `d` raaston ka graph banao aur apne stack wala Tarjan chalao. Kul karib 16 runs lagte hain.

## Code likho

Input padho, `firstDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-day-a-big-round-circle-f-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: sirf ek lamba loop dhoondna. Saanjhe gaon wale kai chhote loops bhi ek circle banate hain.

**Jo property ek baar on hokar off nahi hoti, use time par binary search se dhoondo.**
