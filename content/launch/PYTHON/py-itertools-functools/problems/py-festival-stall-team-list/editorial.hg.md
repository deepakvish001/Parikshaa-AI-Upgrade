## Samasya

**Budget mein aane wali `k` volunteers ki har team kaise list karein?**

```text
Input     Output
3 2 50    1
tara 30   tara om
om 20
jai 40
```

Teen pairs bante hain. Sirf `tara om`, total 50, budget 50 se upar nahi hai.

## Samasya samjho

- `om` phir `tara` chunna wahi team hai jo `tara` phir `om`.
- Jis team ki cost theek budget ke barabar ho wo allowed hai.

> **Note:** order registration position se hai, isliye naam se sort mat karo.

## Hal tak pahuncho

### Example 1: positions banaam alphabet

`mina 2`, `asha 3`, `kabir 9` lo, `k = 2` aur budget 11. Pairs `mina asha` (5), `mina kabir` (11), `asha kabir` (12) ki tarah aate hain. Pehle do rakhe jaate hain. Alphabetical order `asha mina` likhta, jo galat hai.

**Kyun ye example?** ek team theek budget par hai aur naam alphabetical order mein nahi hain.

### Brute force

Saare `2^n` haan ya na wale chunav try karo, `k` logon wale rakho, phir positions se sort karo. `n = 15` par 32768 chunav hain, yahan chalega, par zyaadatar galat size ke hote hain aur bekaar jaate hain.

### Optimal

`combinations` sirf sahi size ke group banata hai. Wo list ke order mein items leta hai aur groups position order mein deta hai, jo statement maangta hai. Har group ki costs jodo, `<=` se compare karo, aur sirf naamon ka tuple append karo. 15 volunteers mein zyada se zyada 6435 groups hote hain.

## Code likho

Input padho, `affordable_teams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C(n, k) * k) hai aur extra space O(C(n, k) * k) hai.

Aam galti: `permutations` use karna, jo har team ki `k!` copies deta hai.

**Jab chunav ke andar order matter na kare, `combinations` use karo.**
