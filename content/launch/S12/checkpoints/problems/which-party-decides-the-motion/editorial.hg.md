## Samasya

**Har party ke liye wo probability nikaalo ki baaki parties T − w se T − 1 ke beech seats laayein, modulo 998244353.**

```text
Input   Output
4 3     249561089 748683265 748683265 748683265
2 50
1 50
1 50
1 0
```

T = 3 par 2 seats wali party 3/4 chance se decide karti hai, dono coin parties 1/4 se, aur kabhi yes na bolne wali party ki bhi value hai, us case ke liye jab uska vote matter karta.

## Samasya samjho

- `c[i]` percent hai, to chance `c[i] · 100⁻¹` hai.
- Party ka apna chance uski value nahi badalta.
- Seats zyada se zyada 4000 hain, to seat totals ki table chhoti hai.

> **Note:** Party sirf baaki parties ke total ke zariye decide karti hai.

## Hal tak pahuncho

### Example 1: do parties aur unme se ek pakki

T = 4 lo, ek party 3 seats wali jo hamesha yes bolti hai, aur ek 1 seat wali jo aadhi baar yes bolti hai. Pehli tab decide karti hai jab doosri yes bole, to 1/2. Doosri hamesha decide karti hai, kyunki pehli 3 laati hai.

**Kyun ye example?** Pakki party wahi case hai jahan aam division toot jata hai.

### Brute force

Har party ke liye baaki se table dobara banao. 1000 parties aur 4000 seats par ye billions of updates hain.

### Optimal

c = 100 wali parties ko table se bahar rakho aur unki seats fixed maano. Baaki sab ki seat totals table banao. Party i hatane ke liye dekho ki table[s] = (1 − p) · rest[s] + p · rest[s − w], to rest[s] chhote s se bade s tak 1 − p se divide karke milta hai, jo zero nahi hai. Zaroori window par rest ka sum lo. Pakki party table me hai hi nahi, to uski window seedha table se padho.

## Code likho

Input padho, `decideChances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-party-decides-the-motion-run]]

Time complexity O(n · S), S is the total number of seats hai aur extra space O(S) hai.

Aam galti: bhool jaana ki c = 100 wali party me 1 − p zero ho jata hai.

**Independent choices wale knapsack ko ek ek item karke ulta kiya ja sakta hai.**
