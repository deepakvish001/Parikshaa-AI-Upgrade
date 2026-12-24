## Samasya

**Wo batting order gino jisme har ek ko apni manzoor position milti hai.**

```text
Input   Output
3       3
110
011
111
```

Player 1 positions 1 aur 2 maanta hai, player 2 positions 2 aur 3, aur player 3 sab. Teen order in lists par khare utarte hain.

## Samasya samjho

- Input ki row `i` player `i` ki positions ki list hai.
- Ek order har player ko ek position deta hai, aur do ki position same nahi hoti.
- Ginti badi ho sakti hai, isliye `1000000007` se modulo lete hain.

> **Note:** Agli bharne wali position hamesha ab tak rakhe players ki ginti hoti hai.

## Hal tak pahuncho

### Example 1: do players jinki ek hi ichha hai

3 players lo jinki rows 100, 111 aur 111 hain. Position 1 kisi ko bhi mil sakti hai. Player 1 use le to baaki do positions 2 aur 3 ko 2 tarah se bharte hain. Player 2 ya 3 position 1 le to player 1 ke liye koi jagah nahi bachti. To jawab 2 hai.

**Kyun ye example?** Isme dikhta hai ki pehle ka chunaav baad wale player ke liye kuch nahi chhodta, aur us branch ki ginti 0 hai.

### Brute force

Har order banakar check karo. 18 players ke liye karib 6 · 10^15 order hain.

### Optimal

`dp[mask]` ko un tareekon ki ginti maano jisme theek `mask` wale players pehli positions bharte hain. Agli position `popcount(mask)` hai. Har khaali player jo use maanta hai, uske liye `dp[mask]` ko `dp[mask | 1 << p]` me jodo. `dp[0] = 1` se shuru karo; jawab saare bits on wali entry hai.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:batting-order-allowed-position-run]]

Time complexity O(2^n · n) hai aur extra space O(2^n) hai.

Aam galti: har position ke willing players ki ginti ko guna karna. Kaun abhi khaali hai, ye pehle ke chunaav par depend karta hai.

**Jab sirf istemaal ho chuki cheezon ka set maayne rakhe, to orders nahi, sets par gino.**
