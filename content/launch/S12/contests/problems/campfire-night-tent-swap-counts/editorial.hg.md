## Samasya

**Har m ke liye wo placings gino jinme theek m scouts apne tent ya d jagah aage wale tent me hon.**

```text
Input   Output
3 1     1 0 3 2
```

3 tents aur d = 1 me har scout ke liye ek hi tent galat nahi hai. Teeno wahi lein to m = 0 wali ek placing banti hai.

## Samasya samjho

- Placing ek permutation hai: ek tent me ek scout.
- `d` 1 se `n - 1` ke beech hai, to tent `i` aur tent `(i + d) mod n` alag hain.
- Output me `n + 1` numbers hain, jinka jod prime ke modulo `n!` hai.

> **Note:** `m = n - 1` ka jawab zero hona zaroori nahi, kyunki har scout ke do galat tents hain.

## Hal tak pahuncho

### Example 1: chaar tents, d = 2

Scouts 0 aur 2 ke galat tents 0 aur 2 hain, aur scouts 1 aur 3 ke 1 aur 3. To 4 lines wali do cycles hain. Koi galat na ho iske liye scouts 0 aur 2 tents 1 aur 3 lein aur baaki 0 aur 2: 4 tareeke.

**Kyun ye example?** Isme ek se zyada cycle dikhti hai.

### Brute force

Saari n! placings try karo. n = 10 ke aas paas ye ruk jaata hai.

### Optimal

`r_k` un tareekon ki ginti maano jinme k galat (scout, tent) pairs chunte hain jinke scouts aur tents alag hon. Galat pairs `g = gcd(n, d)` cycles banate hain, har ek me `2L = 2n/g` edges. Ek cycle me k alag edges chunne ke `2L/(2L-k) * C(2L-k, k)` tareeke hain. Cycles independent hain, to polynomial ko NTT aur repeated squaring se power `g` do; sizes double hote hain, to kharcha O(n log n). Baaki scouts baaki tents `(n-k)!` tareekon se bharte hain. j galat wali placing `C(j, k)` baar gini gayi, to ulta karo: `e_m = sum over k of (-1)^(k-m) C(k, m) r_k (n-k)!`. Factorials me likho to ye ek convolution hai.

## Code likho

Input padho, `tentCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:campfire-night-tent-swap-count-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saare pairs ko ek cycle maanna. Ye sirf `gcd(n, d) = 1` par sahi hai.

**Forbidden jagahein ek graph hain; agar wo cycles hain to matchings gino aur ulta karo.**
