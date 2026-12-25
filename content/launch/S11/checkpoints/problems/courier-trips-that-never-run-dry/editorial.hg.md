## Samasya

**Un ordered branch pairs ko gino jinka raasta K rupaye se 0 se neeche gaye bina chala ja sake.**

```text
Input    Output
5 2      13
1 2 -2
2 3 3
2 4 -3
4 5 4
```

2 rupaye ke saath road 1-2 ki cost 2 hai aur dono taraf se di ja sakti hai. Road 2-4 ki cost 3 hai, to wo gain ke baad hi chalti hai, jaise 3 se aate hue. Kul 13 ordered trips chalti hain.

## Samasya samjho

- Road ka asar dono directions me same hai, par roads ka order same nahi.
- a se b aur b se a do alag pairs hain.
- Check har road ke baad hai, sirf aakhir me nahi.

> **Note:** Sum 4·10^13 tak aur jawab 1.6·10^9 tak ja sakta hai, isliye 64-bit integers lo.

## Hal tak pahuncho

### Example 1: ek chhoti line

Line 1-2-3 lo, asar +4 aur -4, K = 0. Trips 1 se 2 aur 1 se 3 chalti hain. 2 se 1 chalti hai kyunki 4 milte hain. 2 se 3 aur 3 se har trip fail hai. To 3 trips.

**Kyun ye example?** Isse dikhta hai ki wahi do roads ek order me chalti hain aur doosre me nahi.

### Brute force

Har branch se tab tak chalo jab tak paisa kam se kam 0 ho. Gain wale lambe path par ye lagbhag 1.6 billion steps hai.

### Optimal

Centroid c lo. c se guzarne wale a se b path me a se c wala hissa c ki taraf chala jaata hai: c se door jaate hue uski zaroorat `need = max(0, need - w)` se banti hai, aur total se pahunchne par paisa `K + sum` milta hai. c se b wale hisse ko prefix sums ki sabse badi girawat chahiye. Pair tab chalta hai jab pehli zaroorat K tak ho aur girawat pahunchne wale paise tak. Dono lists sort karke sweep karo. Har subtree ke andar wali wahi ginti ghatao, phir c hatao aur tukdon me dohrao.

## Code likho

Input padho, `countTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-trips-that-never-run-d-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: pehle hisse ke liye c se prefix use karna, jabki wo hissa ulti direction me chala jaata hai.

**Centroid par kata path do aadhe paths hai, har ek ka ek number compare karna hai.**
