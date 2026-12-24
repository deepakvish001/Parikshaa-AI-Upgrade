## Samasya

**Ek unsafe junction repair kar sakte ho to safe junctions ka sabse bada juda group batao.**

```text
Input           Output
7               5
3 9 2 1 4 8 6
5
```

Wear 9, 5 se zyada hai. Use repair karne se top aur right junction, 9 ke neeche ke do ends se jud kar 5 bante hain.

## Samasya samjho

- Safe matlab wear zyada se zyada w.
- Group juda hua hona chahiye.
- Ek group me repair ek hi baar.

> **Note:** Group me entry junction ka hona zaroori nahi.

## Hal tak pahuncho

### Example 1: do sides ke beech repair

`9 1 1` lo, w = 5. Akele har safe junction 1 ka group hai. Top repair karne se dono judkar 3 bante hain.

**Kyun ye example?** Unsafe junction do sides ko jod sakta hai, to use dono taraf ke bina repair wale sizes lene padte hain.

### Brute force

Har unsafe junction bari bari repair karo aur saare group naapo. Sahi hai, par 5000 unsafe guna 10000 junctions 50 million steps hai.

### Optimal

Har group ko uske sabse upar wale junction par gino. Junction ke liye `zero` rakho, bina repair ka best neeche wala hissa, aur `one`, zyada se zyada ek repair ke saath. Safe junction me zero = 1 + a0 + b0, aur one = 1 + max(a1 + b0, a0 + b1), kyunki ek hi repair ek side ko milta hai. Unsafe junction me zero = 0 aur one = 1 + a0 + b0, kyunki repair wo khud leta hai. Jawab sabse bada `one` hai.

## Code likho

Input padho, `largestSafeGroup` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:largest-safe-rail-group-one-re-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: a1 aur b1 ko jodna, jisse do junctions repair ho jaate hain.

**Seemit cheez ki har matra ke liye ek value rakho.**
