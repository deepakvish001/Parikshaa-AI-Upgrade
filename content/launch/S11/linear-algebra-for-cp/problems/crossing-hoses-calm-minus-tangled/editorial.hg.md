## Samasya

**Calm plans minus tangled plans, ek prime modulo me nikaalo.**

```text
Input   Output
3       2
110
011
101
```

Sirf bench `1 2 3` aur `2 3 1` wale plan allowed hain. Unme 0 aur 2 crossing hain, to dono +1 ginte hain aur jawab 2 hai.

## Samasya samjho

- Plan ek permutation hai jo sirf `1` wale cells use karta hai.
- Calm plan +1 ginta hai aur tangled plan -1.
- Result modulo 998244353 me hai, to -1 ko 998244352 print karte hain.

> **Note:** Bina sign ke saare plans ginna bahut mushkil problem hai. Sign hi ise aasaan banate hain.

## Hal tak pahuncho

### Example 1: do joiner, ek cell band

Rows `11` aur `01` lo. Joiner 2 ko bench 2 lena hi hai, to joiner 1 bench 1 leta hai. Is plan me koi crossing nahi, jawab 1 hai. Is triangle ka determinant 1 guna 1 hai, wahi value.

**Kyun ye example?** Triangle shape grid me ek hi plan hota hai, aur uska determinant bas diagonal hai.

### Brute force

Saare `n!` permutations try karke crossing gino. 200 joiner ke liye ye number sau se zyada digits ka hai.

### Optimal

Permutation ke crossing pairs uske inversions hain, to plan ka sign permutation ka sign hai. Cells ka product allowed plan ke liye 1 aur warna 0 hai. Isliye signed sum theek determinant hai. Prime modulo me Gaussian elimination karo: non-zero pivot chuno, upar swap karo aur sign palto, phir neeche ka column saaf karo. Pivots multiply karo.

## Code likho

Input padho, `hoseBalance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crossing-hoses-calm-minus-tang-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: row swap ke baad sign bhoolna, ya diagonal cell zero hote hi haar maan lena jabki neeche ki row kaam aa sakti thi.

**Saare one-to-one assignments par signed sum determinant hota hai.**
