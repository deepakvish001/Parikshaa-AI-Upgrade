## Samasya

**Stalls ke ghere me khaate a ko b banane ke liye ek hi tarah ke sabse kam moves batao.**

```text
Input       Output
5           3
4 0 0 0 0
1 0 1 0 2
```

Stall 1 ko do baar aur stall 2 ko ek baar chunne se theek b milta hai, aur isse chhota koi set nahi.

## Samasya samjho

- Move total kabhi nahi badalta.
- Move seedha ulta nahi hota, sirf baaki har stall ko ek-ek baar chunkar.
- Beech me number zero se neeche ja sakte hain.

> **Note:** Har stall ko ek baar chunne se kuch nahi badalta. Aakhir me yahi azaadi kaam aati hai.

## Hal tak pahuncho

### Example 1: chaar ka ghera jahan total barabar hain par fail

a = 2 0 0 0 aur b = 0 2 0 0 lo, to badlaav -2, 2, 0, 0 hain. Unke prefix sums -2, 0, 0, 0 hain aur jod -2. Ye 4 se divide nahi hota, to koi pehla step ghera band nahi karta aur jawab -1 hai. b = 0 1 0 1 ho to prefixes -2, -1, -1, 0 hain, jod -4, to pehla step 1 hai.

**Kyun ye example?** Isse dikhta hai ki barabar total zaroori hai par kaafi nahi.

### Brute force

Ek-ek move karke khaata dar khaata khojo. Khaaton ki ginti itni tez badhti hai ki sirf thode stall chalte hain.

### Optimal

Moves ka kram matter nahi karta, to x[i] stall i ke picks maano. i par badlaav x[i-1] - 2x[i] + x[i+1] hai. To har step x[i+1]-x[i] pichhle step plus b[i]-a[i] hai. Saare steps c plus ek prefix sum hain. Ek chakkar me x wapas aata hai, to steps ka jod 0 hai: n guna c plus prefixes ka jod 0. Poora c na mile to -1. Saare solutions har stall par ek hi number se alag hain, to sabse chhota pick 0 karo.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-ledger-give-neighbours-ki-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Barabar total par ruk jaana aur n se divide hone ki shart bhool jaana.

**Ghere me ek chakkar ka jod zero hona chahiye.**
