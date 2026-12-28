## Samasya

**Har stop aur sheet ke liye expected discounted total nikaalo jab driver tay rule book par chalta hai.**

```text
Input                  Output
1                      11.333333 2.000000
3 2 2 0.500000         14.666667 2.000000
0 0 1                  0.000000 0.000000
0.8000 0.2000
1.0000 0.0000
0.5000 0.5000
0.0000 1.0000 0.0000
0.0000 1.0000 0.0000
1.0000 0.0000 0.0000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
5 0
0 5
9 1
20 0
0 0
0 0
```

Stop 0 aur 1 ek doosre par le jaate hain, isliye har keemat ko doosri chahiye. Sirf 34/3 aur 44/3 ka joda dono par baithta hai.

## Samasya samjho

- Rule book ke chances raston ko milate hain, van kahan jaati hai usmein bhi aur kya likha jaata hai usmein bhi.
- End stops ki row khaali hai, purani book wahan kuch bhi kahe.
- Saari sheets ke raste wahi hain, sirf likhe hue numbers alag hain.

> **Note:** `gamma` 1 par bhi system ka ek hi jawab hai, kyunki van pakka end stop tak pahunchti hai. Khaali rows ke bina koi jawab nahi hota.

## Hal tak pahuncho

### Example 1: dobara koshish karne wali van

Ek trip 2 likhti hai. 0.75 chance se van usi stop par laut aati hai, 0.25 se din khatam, `gamma` 1. Keemat V = 2 + 0.75 V maanti hai, to 0.25 V = 2 aur V = 8.

**Kyun ye example?** Jis keemat ko khud ki zaroorat ho wo gol chakkar nahi hai: wo ek unknown ka ek equation hai.

### Brute force

0 se shuru karo aur ek trip aage dekhte raho jab tak kuch na badle. `gamma` 0.99999 ho to 10 lakh se zyada rounds lagte hain.

### Optimal

`P` aur `R` ko `pi` se mila kar average moves aur average pay banao, aur end stops ki rows khaali karo. Ab keematein = pay + `gamma` × moves × keematein. Keematein ek taraf lao aur saari sheets ko columns bana kar system ek baar solve karo. 130 stops par ismein lagbhag ek millisecond lagta hai.

## Code likho

Input padho, `route_price` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * A * S + S^3) hai aur extra space O(S * A * S) hai.

Aam galti: `gamma` ko thoda kam kar dena taaki kuch bigde nahi. 10,000 trips wale din ki keemat ka bada hissa tab kho jaata hai.

**Fixed policy keematon ko seedhe linear equations bana deti hai: unhe solve karo, unka intezaar mat karo.**
