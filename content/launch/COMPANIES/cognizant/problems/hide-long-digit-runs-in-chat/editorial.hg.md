## Samasya

**Har us number block ke aakhri do digits chhod kar saare digits chhupao jisme kam se kam k digits hain.**

```text
Input                     Output
4                         pay**-*6.5x12-3to45--67
pay98-76.5x12-3to45--67
```

Block `98-76.5` me paanch digits hain, jo 4 se kam nahi, to teen digits `*` bante hain. Block `12-3` me sirf teen digits hain. `45--67` ke do dash do chhote blocks banate hain.

## Samasya samjho

- Block me digits ke beech ek-ek dash ya dot ho sakta hai.
- `k` me sirf digits gine jaate hain.
- Separators kabhi nahi badle jaate.

> **Note:** Separator block ka hissa tabhi hai jab uske dono taraf digit ho.

## Hal tak pahuncho

### Example 1: ek toota hua number aur ek chhota

`k = 4` aur `ab5-5-5-5-.9` lo. Block `5-5-5-5` me chaar digits hain, to wo `*-*-5-5` banta hai. Phir `-.` block khatam karta hai, aur `9` ek digit wala block hai.

**Kyun ye example?** Isme ek-ek separator hain jo jodte hain, aur ek double separator jo nahi jodta.

### Brute force

Har digit se dono taraf chal kar block dhoondo aur dobara gino. 100000 digits ka ek block ho to ye karib 10 billion steps hain.

### Optimal

Ek baar me ek block sambhalo. Digit se shuru karo. Agla character digit ho to ek step, ya separator ho jiske baad digit ho to do step chalo. Raaste me digits gino. Ginti `k` tak pahunche to block par dobara jao aur pehle `count - 2` digits badlo. Block ke baad se aage badho, to har character zyada se zyada do baar dekha jaata hai.

## Code likho

Input padho, `hideNumbers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hide-long-digit-runs-in-chat-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: digits ki ginti ki jagah block ki length check karna.

**Pehle poora group dhoondo, phir tay karo ki uska kya karna hai.**
