## Samasya

**Decoder ke sizes se uske parameters, training flops, training memory aur cache gino.**

```text
Input                    Output
1                        236 6240 2832 24
10 4 1 2 1 8 0 3 5 2 1
```

Model 236 numbers store karta hai. Token unme se sirf 184 se multiply hota hai, kyunki embedding aur norms flops mein nahi gine jaate.

## Samasya samjho

- $P$ batata hai kya store karna hai, aur $M$ batata hai token kisse multiply hota hai.
- Kam key-value heads se sirf keys, values aur cache chhote hote hain.
- Adam ke do numbers 4 bytes ke hi rehte hain, chahe weights 1 ya 2 bytes ke hon.

> **Note:** Formula ka 3 ek forward pass aur lagbhag do ke barabar backward pass hai. `s` wala hissa khud attention hai: row par scores aur weighted sums.

## Hal tak pahuncho

### Example 1: do layers ka khilona

V = 10, d = 6, L = 2, h = 3, g = 1, f = 5, tied lo. Ek head 2 chauda hai. Attention 36 + 12 + 12 + 36 = 96 aur feed-forward 90 hai, isliye layer mein 186 aur do norms ke 12 hain. Total 60 + 2 × 198 + 6 = 462. Token 372 + 60 = 432 numbers se milta hai.

**Kyun ye example?** Isme tied table bhi hai aur kam key-value heads bhi, wahi do jagah jahan dono gintiyan alag hoti hain.

### Brute force

Har layer ki har matrix ki list banao aur jod do. Ye sirf kuch sau jod hain, par list mein ek hissa chhootna aasaan hai.

### Optimal

Ek layer gino, $2d^2 + 2dgk + 3df$, aur `L` se multiply karo. Table ko $M$ mein hamesha ek baar jodo, aur $P$ mein dobara tabhi jab head apna ho. Memory $P(2p + 8)$ hai aur cache $2Lgk \cdot s \cdot b \cdot p$. Python integers ki koi upari seema nahi, isliye har digit sahi rehta hai.

## Code likho

Input padho, `weigh_model` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Flops ko NumPy ke 64-bit integers mein rakhna. Wo program roke bina ghoom jaate hain aur negative bhi ho sakte hain.

**Har matrix se do sawaal poocho: kya ye store hoti hai, aur kya isse multiply hota hai?**
