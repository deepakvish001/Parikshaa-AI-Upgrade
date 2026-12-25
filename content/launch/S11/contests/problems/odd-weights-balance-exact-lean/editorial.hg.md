## Samasya

**Baat 1, 3, ..., 2n−1 ko do paldon par aise rakho ki left minus right theek d ho.**

```text
Input   Output
2       RLRL
4 4     -1
3 -5
```

Pehle case me left palde ko (16 + 4) / 2 = 10 gram chahiye, aur 7 + 3 se milta hai. Doosre me (9 − 5) / 2 = 2 gram chahiye, jo odd baat ka koi set nahi deta.

## Samasya samjho

- Saare baat use hote hain, to dono palde milkar `n²` gram ke hain.
- Koi bhi sahi choice accept hoti hai.
- Numbers 10^10 tak jaate hain, 32 bits se bahar.

> **Note:** Sawaal sirf itna hai ki kaun se baat left jaayein. Baaki apne aap right jaate hain.

## Hal tak pahuncho

### Example 1: paanch baat

Baat 1, 3, 5, 7, 9 lo aur d = 7. Left palde ko (25 + 7) / 2 = 16 chahiye. 9 lo, 7 bacha. 7 lo, kuch nahi bacha. To left palde par 9 aur 7 hain.

**Kyun ye example?** Isme greedy choice dikhti hai, aur bacha hua zero tak pahunchta hai.

### Brute force

Left palde ke liye baat ka har set try karo. 100000 baat ke saath ye namumkin hai.

### Optimal

Left palde ka wazan `S = (n² + d) / 2` hona chahiye, 0 se `n²` tak whole number. Akela 2 nahi banta, kyunki 1 ek hi baar aata hai, aur `n² − 2` ka matlab right palde par 2. Baaki har total banta hai. Sabse bade baat se neeche chalo aur fit ho to lo, jab tak usse theek 2 na bache. Us case me chhote baat zaroorat poori kar dete hain.

## Code likho

Input padho, `splitWeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:odd-weights-balance-exact-lean-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: seedha greedy jo har fit hone wala baat le aur aakhir me 2 chahiye reh jaaye.

**Banane se pehle wo total dhundo jo kabhi nahi ban sakte.**
