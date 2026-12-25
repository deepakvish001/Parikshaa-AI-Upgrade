## Samasya

**Poori row n ke product ko p ki power aur baaki modulo p^e me todo.**

```text
Input   Output
2       5 3
4 2 3   2 1
5 2 2
```

96 = 32 · 3, to p = 2 ke liye E = 5 aur M = 3. Modulo 8 me wo 3 hi rehta hai.

## Samasya samjho

- `M` me factor `p` nahi, to uska remainder kabhi 0 nahi.
- `E` seedha number hai jo 10^15 se bada ho sakta hai.
- Har sawaal ka apna `p` aur `e` hai.

> **Note:** n 10^14 tak hai, to row ke entries par loop bhi bahut slow hai.

## Hal tak pahuncho

### Example 1: ginna ki number kitni baar aata hai

n = 4 ke liye product 4!^5 ko 4 tak ke saare factorials ke squares se divide karne par milta hai. Number 1 -3 baar, 2 -1 baar, 3 1 baar aur 4 3 baar aata hai. To R = 3 · 64 / 2 = 96.

**Kyun ye example?** Isse rule j^(2j − n − 1) dikhta hai, jahan chhote numbers cancel hote hain.

### Brute force

Saare entries banao aur guna karo. Product me karib n² digits hote hain, to sirf bahut chhota n chalega.

### Optimal

R, j^(2j − n − 1) ka product hai. E, p ki powers P par (n//P)·(P−1−n mod P) ka jod hai. M ke liye p se na bantne wale numbers ko modulo q = p^e residue r se group karo. Group ke exponents arithmetic series banate hain. Wo sirf modulo φ = q − q/p chahiye, kyunki r^φ 1 hai. Multiples j = p·t ka unit hissa t wala hai aur exponent 2p·t − n − 1, to n//p par step ko p se guna karke dohrao.

## Code likho

Input padho, `productRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-number-from-all-bell-choic-run]]

Time complexity O(t · q · log_p n · log q), q = p^e hai aur extra space O(1) hai.

Aam galti: exponents ko φ ki jagah q se reduce karna, ya p ke factors gin kar multiples ko chhod dena.

**Weighted factorials bhi waise hi toot-te hain: units abhi, multiples ek level neeche.**
