## Samasya

**Har limit `L` ke liye `s` ke kam se kam kitne pieces, har ek zyada se zyada `L` lamba, milkar `t` banate hain?**

```text
Input   Output
abac    5 3 2 2 2
acaba
```

`abac` me `ac` aur `aba` hain, isliye size 3 se aage 2 pieces kaafi hain. Size 2 ko `aba` todna padta hai, aur size 1 ko 5 single beads chahiye.

## Samasya samjho

- Piece ka hissa bhi piece hota hai, isliye lamba pehla piece kabhi bura nahi hota.
- `L` badhne par numbers kabhi nahi badhte.
- Agar `t` ka ek bead type `s` me nahi hai, to saare numbers -1 hain.

> **Note:** `L` ka best plan `L + 1` ke plan se kaafi alag jagah kat sakta hai.

## Hal tak pahuncho

### Example 1: bacha hua bead jo agle piece me judta hai

`s = abcab` aur `t = abcabc` lo. Bina limit ke plan `abcab`, `c` hai. Size 3 ke liye `abc`, `abc`. Size 2 ke liye `ab`, `ca`, `bc`, yaani 3 pieces. Free plan ko size 2 ke liye kaatne se 2 + 1 + 1 = 4 aata.

**Kyun ye example?** Isse dikhta hai ki free plan ko bas kaat dena kaafi nahi.

### Brute force

Har size ke liye design par chalo. Agar aadhe design me har bead ka ek jump hai, to 50000 sizes me se har ek ke liye 50000 jumps, yaani 2.5 billion steps.

### Optimal

Dono strings ko ulta suffix automaton se padho, isse `reach[i]` milta hai, position `i` par sabse lamba piece. Size `L` ke liye jump `min(L, reach[i])` hai. Theek `L` beads ke jumps zyada se zyada `m / L` hain, sab milkar karib `m ln m`. `reach[i] < L` wala jump saare bade sizes ke liye wahi rehta hai. To `i` ko `i + reach[i]` se ek union-find me jodo jo jumps ki ginti bhi rakhta hai. Phir `L` ka walk sirf poore jumps karta hai.

## Code likho

Input padho, `armPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:an-arm-for-every-size-run]]

Time complexity O(|s| + m log m) jumps, times the small cost of a union-find step hai aur extra space O(|s| + m) hai.

Aam galti: union-find ke raaste chhote karna par unke jumps ko na jodna.

**Steps ko kam lambe aur frozen chhote steps me baanto.**
