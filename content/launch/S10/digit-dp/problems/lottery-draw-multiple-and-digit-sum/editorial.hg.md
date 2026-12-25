## Samasya

**1 se N tak ke wo numbers gino jo k se divisible hain aur jinka digit sum s hai.**

```text
Input    Output
99 3 9   10
```

k = 3 aur s = 9 par digit sum 9 wala har number 3 ka multiple hai, aur 99 tak aise das numbers hain.

## Samasya samjho

- Dono rules ek saath lagne chahiye.
- `k` itna bada ho sakta hai ki use state me rakhna mumkin nahi.
- Ticket me zyada se zyada 13 digits hain, to bahut bada `s` kisi se match nahi karta.

> **Note:** Digit DP ko positions × sums × remainders states chahiye. k 10^9 tak ho to ye fit nahi hota.

## Hal tak pahuncho

### Example 1: 100 ke block wala split

k = 7, s = 10 aur tickets hi · 100 + lo lo. hi = 1 par low part ka digit sum 9 hona chahiye, aur 100 + lo 7 ka multiple, yaani lo mod 7 = 5. Low part 54 fit hai: 154, 7 · 22 hai aur uske digits ka sum 10 hai.

**Kyun ye example?** High part ek hi pair tay karta hai jo low part me hona chahiye.

### Brute force

10^12 tak har ticket check karo. Bahut slow hai, aur chhote k ke multiples bhi bahut zyada hain.

### Optimal

B ko N ke square root ke paas chuno. Ticket hi · B + lo hai jahan lo < B, aur uska digit sum sum(hi) + sum(lo) hai. Wo k se divisible hai jab lo mod k, −hi · B mod k ke barabar ho. To saare low parts ek baar (digit sum, remainder) pair se gino. Har poore high part ke liye zaroori pair ki ginti jodo. Aakhri high part ke saath sirf N mod B tak ke low parts hain, unhe seedha test karo. Kaam karib 2 · 10^6 steps hai.

## Code likho

Input padho, `countWinners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-draw-multiple-and-digi-run]]

Time complexity O(√N) hai aur extra space O(√N) hai.

Aam galti: aakhri adhoora block bhool jaana, ya remainder me hi ko B se multiply karna bhool jaana.

**Jab remainder state banne ke liye bahut bada ho, to number ko todo aur do halves ko milao.**
