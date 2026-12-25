## Samasya

**Signs lagane ke wo tareeke gino jinme shuru karne wala player jeetta hai.**

```text
Input   Output
4 1 2   6
1 1
1 2
```

16 me se chhe tareeke 1 ya 3 moves ka raasta banate hain.

## Samasya samjho

- Signs type se gine jaate hain, jumps se nahi.
- Gali se baahar ka jump move nahi hai.
- Har gali ki length aur types same hain.

> **Note:** Sirf 5 Grundy numbers ho sakte hain, kyunki ek sign ke zyada se zyada 4 jumps hain.

## Hal tak pahuncho

### Example 1: 3 patthar, sab signs me jumps 1 aur 2

Patthar 3 ka number 0 hai. Patthar 2 us tak pahunchta hai, to 1. Patthar 1, 1 aur 0 tak pahunchta hai, to 2. Aisi do galiyan 2 XOR 2 = 0 deti hain aur Meera haarti hai, jabki ek gali par wo jeetti hai.

**Kyun ye example?** Isse dikhta hai ki jeeti hui galiyan ek doosre ko kaat sakti hain.

### Brute force

Akeli ek gali ke hi `6^300` tak tareeke hain.

### Optimal

Gali ko ant se bharo. State agle 4 pattharon ke numbers hain, zyada se zyada 625 states. Sign wo sabse chhota number deta hai jis tak pahunch nahi hai, aur state khisakti hai. Patthar 1 ke baad `F[g]` number `g` wale tareekon ki ginti hai. `r` galiyon ke liye aisi `r` values ka XOR chahiye. Size 8 ka Walsh-Hadamard transform ise har entry ki power `r` bana deta hai. 8 powers ka average XOR 0 wale tareekon ki ginti hai; ise saare tareekon me se ghatao.

## Code likho

Input padho, `firstWins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orchard-lanes-lantern-game-run]]

Time complexity O(n · t · 5^4 + log r) hai aur extra space O(5^4) hai.

Aam galti: gali ke liye sirf jeet ya haar rakhna.

**Andar wale DP ko state me daalo, phir ek jaise hisson ko transform se jodo.**
