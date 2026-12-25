## Samasya

**Har school dikhne tak draws ki expected ginti nikaalo.**

```text
Input   Output
2       332748120
2 1
```

Sample 1 me akela ticket faisla karta hai: 2, 2 ya 3 draws par rukta hai, to 7/3.

## Samasya samjho

- Tickets wapas nahi daale jaate.
- Drawing us pehle pal par rukti hai jab koi school baaki na ho.
- Ek school ke andar bhi saare tickets alag hain.

> **Note:** Rukne ka time schools ke pehle times ka maximum hai.

## Hal tak pahuncho

### Example 1: ek ticket aur teen tickets wale do schools

N = 4. s tickets wale group ka pehla ticket 5/(s+1) par hota hai. Sizes 1, 3 aur 4 par 5/2, 5/4 aur 1. Maximum 5/2 + 5/4 − 1 = 11/4.

**Kyun ye example?** Isse niyam dikhta hai: akele schools jodo, pairs ghatao, aur aise hi aage.

### Brute force

Har school ke bache tickets follow karo. States guna hote hain aur phat jaate hain.

### Optimal

Kisi bhi numbers ka maximum, non-empty subsets par (−1)^(size+1) guna minimum ka jod hai. Expected values par bhi ye chalta hai. s tickets wale schools ke set ka minimum, N me s marked me se pehla hai, average (N+1)/(s+1), kyunki baaki N−s tickets s+1 barabar gaps me bantte hain. To sirf s matter karta hai. (1 − x^c) ke product ka coefficient f[s], s tickets wale subsets ki sign wali ginti hai. Use 0/1 knapsack jaise banao aur jodo.

## Code likho

Input padho, `expectedDraws` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-lottery-until-every-schoo-run]]

Time complexity O(n · N), N the number of tickets hai aur extra space O(N) hai.

Aam galti: knapsack chhote size se bharna, jisse ek school kai baar aa jaata hai.

**Saare groups dekhne ka time maximum hai; use minimums me badlo.**
