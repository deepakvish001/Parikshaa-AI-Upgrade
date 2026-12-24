## Samasya

**Notes ke aise sets gino jinka sum theek `x` ho, jahan order matter nahi karta.**

```text
Input      Output
4 10       5
2 5 3 10
```

Paanch hain: 2 ke paanch notes; 2 ke do aur 3 ke do; 2, 3 aur 5; 5 ke do; aur 10 ka ek note.

## Samasya samjho

- Har value kitni bhi baar use ho sakti hai.
- 2+3 aur 3+2 ek hi chanda hai, do nahi.
- Jawab bahut bada ho sakta hai, isliye modulo `1000000007` lete hain.

> **Note:** Agar `x` kisi bhi tarah nahi banta to ginti apne aap 0 hai, alag case nahi chahiye.

## Hal tak pahuncho

### Example 1: 1 aur 3 ke notes, amount 4

`ways[0] = 1` se shuru karo. Note 1 ke baad 0 se 4 tak har amount ka ek tareeka hai. Ab 3 jodo: `ways[3]` = 1 + `ways[0]` = 2, aur `ways[4]` = 1 + `ways[1]` = 2. 4 ke do tareeke 1+1+1+1 aur 1+3 hain.

**Kyun ye example?** Order gine to yahan 3 aata, kyunki 1+3 aur 3+1 dono gin liye jaate.

### Brute force

Har value ke liye uske notes ki har ginti try karo. Try karne wale combinations `n` ke saath exponential badhte hain.

### Optimal

`ways[s]` sirf ab tak li gayi values se `s` rupaye ke chandon ki ginti hai. Nayi value `v` har `s` ke liye `s - v` wale saare chandon me `v` ka ek aur note jodti hai. Isliye `s` ko `v` se seedha chalao aur `ways[s] += ways[s - v]` karo. Ek value khatam karke agli lete hain, isliye har set sirf ek tay order me banta hai.

## Code likho

Input padho, `countWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ways-to-hand-over-donation-run]]

Time complexity O(n · x) hai aur extra space O(x) hai.

Aam galti: amounts ko bahar wale loop me rakhna. Tab same notes ka har order alag ginta hai.

**Items bahar to sets ginte ho; amounts bahar to sequences.**
