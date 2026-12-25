## Samasya

**Coprime beat numbers wale do jingles ke beech sabse badi doori nikalo.**

```text
Input       Output
5           3
6 5 4 3 2
```

6 5 4 3 2 me 5 aur 2 ka pair 3 door hai. 6 ka akela partner 5 hai, doori 1.

## Samasya samjho

- Pair alag positions par hona chahiye.
- Beat 1 har beat se unrelated hai, doosre 1 se bhi.
- Pair na ho to -1 print karo.

> **Note:** Saare pairs compare karna n me quadratic hai.

## Hal tak pahuncho

### Example 1: jawab jo kabhi peeche nahi jaata

7 6 6 6 9 lo. i = 1 par beat 7 baad walon se unrelated hai, to best 4 tak chadhta hai. Uske baad sirf 4 se door positions matter karti hain, aur koi nahi hai. Jawab 4.

**Kyun ye example?** Isse dikhta hai ki best bada ho jaaye to baad wale i ke paas check karne ko kam bachta hai.

### Brute force

Saare pairs try karo: jab lagbhag sab related hon to 5 · 10^9 gcd calls.

### Optimal

Jawab ko sirf badhna hai. i + best ke aage wali positions ke counters squarefree divisors se rakho. x ke coprime members ki ginti d | x par mu(d) guna counter(d) ka sum hai. Jab tak ye positive hai, best se lamba pair hai, to position i + best + 1 hatao aur best badhao. Phir i badhao aur ek aur position hatao. Har position ek baar nikalti hai.

## Code likho

Input padho, `longestWait` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-wait-between-unrelated-run]]

Time complexity O((n + V) log V + n · 64) hai aur extra space O(V log V) hai.

Aam galti: i badhne par position hatana bhoolna, jisse bahut paas wale pairs gin liye jaate hain.

**Jab sirf behtar jawab chahiye, to candidates ka set sirf ghatta hai.**
