## Samasya

**Har query ke liye [L, R] me un positions ko gino jahan token t hai.**

```text
Input     Output
3 0 1 2   2
1 8 0     7
3 20 2
```

Modulo 3 me 0 1 1 2 0 2 2 1 repeat hota hai, to pehli query 2 aur doosri 7 deti hai.

## Samasya samjho

- Positions 1 se shuru hoti hain.
- Har query ki apni range aur value hai.
- Range 10^18 tak ho sakti hai.

> **Note:** Ginti ke liye 64 bit chahiye.

## Hal tak pahuncho

### Example 1: modulo 2, shuru 0 aur 1

Tokens 0, 1, 1, 0, 1, 1 hain, period 3. Positions 1 se 6 me value 1 chaar baar aati hai.

**Kyun ye example?** Period 3 se chhote numbers me poore period wala trick dikhta hai.

### Brute force

R tak har token banao. R 10^18 hai, ye khatam nahi hoga.

### Optimal

Agla token pichhle do par tikta hai, aur ghatakar pichhla pair mil jaata hai. To pairs ek loop banate hain jo shuru par lautta hai. Uski length `6m` tak hai. Ek baar chalo aur har value ki positions rakho. `N` tak ginti `N // P` guna positions ki sankhya, plus `N % P` se neeche wali positions, binary search se. Query ka jawab `R` tak ki ginti minus `L - 1` tak ki.

## Code likho

Input padho, `countShows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-token-series-count-in-ra-run]]

Time complexity O(P + q log P), P ≤ 6m hai aur extra space O(P + m) hai.

Aam galti: period ko `m` maan lena.

**Jo rule ulta chal sake wo shuru se hi repeat hota hai, to ek period har query ka jawab hai.**
