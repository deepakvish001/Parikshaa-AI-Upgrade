## Samasya

**Wo moves gino jinke baad doosra bhakt jeet na sake.**

```text
Input         Output
6 2           1
1 2 3 4 2
5 1 6 4 2 1
```

Depth 2 aur 3 wale stones 3, 4 aur 6 me ek jump hai, aur ek move unka XOR 0 kar deta hai.

## Samasya samjho

- Diya ek baar me theek `d` steps chalta hai.
- `d` se kam depth wale stones se diye nahi ja sakte.
- Moves stone ya diyon ki ginti se alag hote hain.

> **Note:** Depth h wale diye me floor(h / d) jumps bache hain.

## Hal tak pahuncho

### Example 1: ek seedha raasta

d = 1 aur teen stones ka raasta lo jin par 0, 1 aur 6 diye hain. Sirf stone 2 me odd jumps hain, to X = 1. Stone 2 apna 1 diya gira sakta hai. Stone 3 bhi diye upar bhej sakta hai: stone 2 ko 0 hona padta, par wo sirf badh sakta hai, to nahi. To 1 move hai.

**Kyun ye example?** Isse dikhta hai ki even stone, odd stone me jodkar X badalta hai.

### Brute force

Har position search karo. Positions diyon ke saath exponential badhti hain, to ye sirf chhote trees par chalta hai.

### Optimal

Ye bhes badla Nim hai. Jumps = floor(depth / d). Even jumps wale diye maayne nahi rakhte, kyunki unke har move ka jawab wahi diye phir chalakar diya ja sakta hai. To odd stones ka XOR X faisla karta hai, aur X = 0 matlab koi jeetne wala move nahi. Odd stone se nayi ginti a XOR X honi chahiye, jo a se chhoti ho. Depth d ya zyada wale even stone se ancestor u ko a[u] se a[u] XOR X tak badhna hai, to need = wo minus a[u], aur 0 < need ≤ a[v]. Depth first walk me current raasta array me rakho taaki u turant mile.

## Code likho

Input padho, `countWinningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diyas-up-the-temple-steps-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf odd stones ke moves ginna.

**Staircase game me ignore kiye steps ke moves bhi maayne rakhte hain.**
