## Samasya

**Keeper ki aage wali chaal chalao aur rounds aur kholne ka order batao.**

```text
Input   Output
4 2     2
2 1     2 4 1 3
4 3
```

Gate 1, gate 2 ka intezaar karta hai, to pehle 2 khulta hai. Gate 3, 4 ka, to agla 4. Gate 1 aur 3 ab peeche hain, unhe wo round 2 me leta hai.

## Samasya samjho

- Keeper ki jagah uska aakhri khola hua gate hai.
- Aage free hua gate isi round me khul sakta hai.
- Peeche free hua gate uske ghoom kar aane tak rukta hai.

> **Note:** Free hue gate ko usi gate se compare karte hain jisne use free kiya, kyunki keeper wahin khada hai.

## Hal tak pahuncho

### Example 1: ek gate aage free, ek peeche

3 gates lo, rules `2 1` aur `2 3`. Round 1 me 2 khulta hai, phir 3 jo aage hai. Gate 1 peeche hai, isliye round 2 me. Jawab 2 rounds, order 2 3 1.

**Kyun ye example?** Dono gate ek saath free hote hain par alag rounds me khulte hain. Sirf smallest-first order 2 1 3 deta.

### Brute force

Gate-gate chalo aur har ek check karo. Ulti chain me har round ek hi gate khulta hai, yaani 100000 rounds of 100000 gates.

### Optimal

Aage ke ready gates ka ek min-heap aur peeche walon ka doosra rakho. Aage wale se nikaalo. `g` kholne se `v` free ho to `v > g` par aage wale me, warna peeche wale me daalo. Aage wala khaali ho to heaps swap karo aur round badhao. `n` se kam gates khule to circle hai.

## Code likho

Input padho, `keeperRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:keeper-walks-gates-in-circle-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: ek hi heap rakhna, jisse keeper muft me peeche chala jaata hai.

**Ready items ko current position se baant do to gol chaal do heaps ban jaati hai.**
