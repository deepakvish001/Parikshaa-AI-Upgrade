## Samasya

**Uncovered dinon ke maximal tukdon ki expected ginti nikaalo.**

```text
Input    Output
5 3      549034395
1 2 50
4 5 20
2 4 50
```

Yahan sirf din 1, 3 aur 5 par gap shuru ho sakta hai, chances 1/2, 1/4 aur 1/10 se.

## Samasya samjho

- Din uncovered tabhi hai jab us din book har pilot bimaar ho.
- Pilot ki bimaari poori booking par lagti hai, to padosi din independent nahi hain.
- Jin dinon ke pilots same hain wo saath-saath uncovered hote hain.

> **Note:** `p = 0` par chance zero hai, aur zero ka inverse nahi hota.

## Hal tak pahuncho

### Example 1: do overlapping bookings

4 din lo, bookings 1 se 2 aur 2 se 3, dono `p = 50`. Din 1 se 4 ke chance 1/2, 1/4, 1/2 aur 1 hain. Din 1 aur 2 dono uncovered 1/4 chance se, din 2 aur 3 1/4 se, din 3 aur 4 1/2 se. Starts 1/2, 0, 1/4 aur 1/2 hain, to jawab 5/4 hai.

**Kyun ye example?** Isse dikhta hai ki do dinon ka saath wala chance unke pilots ke union se banta hai, do chances ke product se nahi.

### Brute force

Bimaar pilots ke saare sets aazmao aur har ek me gaps gino. 2^30000 sets ban jaate hain.

### Optimal

Linearity se har din ke liye wahan gap shuru hone ka chance jodo. Wo din `d` uncovered ka chance minus `d-1` aur `d` dono uncovered ka chance hai. Dono dinon ke pilots `d-1` wale aur `d` par shuru hone wale hain. To sirf bookings ke start aur end par term zero nahi hota. Un par sweep karo, non-zero chances ka product aur zeros ki ginti rakho.

## Code likho

Input padho, `expectedStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:uncovered-standby-stretches-ex-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Do dinon ko independent maankar chances guna karna, ya zero chance se divide karna.

**Cheezein kahan shuru hoti hain ye gino, to expectation chhote local chances ka sum ban jaata hai.**
