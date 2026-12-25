## Samasya

**Bachdon `1..n` ko `k` sheds me baantne ke tareeke gino jinme `d` se paas ke tags alag hon.**

```text
Input   Output
4 3 2   3
```

Teen jodiyan saath reh sakti hain, aur theek ek ko rehna hai, to jawab 3 hai.

## Samasya samjho

- Sirf grouping matter karti hai, sheds ke naam nahi.
- Niyam bachde `i` ko theek pehle wale `d - 1` bachdon ke sheds se rokta hai.
- `n < d` ho to sab akele rahenge.

> **Note:** `S(N, K)`, doosre tarah ka Stirling number, N alag cheezon ko K non-empty bina naam wale groups me baantne ke tareeke hain. Yeh `S(N, K) = K·S(N-1, K) + S(N-1, K-1)` maanta hai.

## Hal tak pahuncho

### Example 1: padosi alag rakhe gaye

5 bachde, 3 sheds, d = 2 lo. Har naya bachda apne theek pehle wale ke shed ko chhod kar kisi me ja sakta hai. Formula S(4, 2) = 7 tareeke deta hai.

**Kyun ye example?** Isse dikhta hai ki niyam dono numbers ko ek se ghata deta hai.

### Brute force

Bachdon ko ek-ek karke allowed shed me rakho aur gino. Yeh Bell numbers ki tarah badhta hai aur 12 bachdon ke aas paas ruk jaata hai.

### Optimal

Pehle d-1 bachde sab ek doosre ke paas hain, to har ek ka apna shed hai. Bachda i ≥ d aaye to uske pehle ke d-1 bachde aapas me paas hain, to d-1 alag sheds me hain. j sheds hon to wo j-d+1 me ja sakta hai ya naya khol sakta hai. J = j-d+1 aur I = i-d+1 rakhne par yeh Stirling recurrence hi hai, to jawab `S(n-d+1, k-d+1)` hai. Naam wale groups ke tareeke gino, khaali group wale inclusion-exclusion se hatao, aur K! se bhaag do: `S(N,K) = Σ (-1)^i (K-i)^N / (i! (K-i)!)`. Fast powers se O(K log N).

## Code likho

Input padho, `countSheds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-farm-calves-apart-in-she-run]]

Time complexity O(k log n) hai aur extra space O(k) hai.

Aam galti: poori table banana, jo yahan bahut badi hai, ya `n < d` wala case bhoolna.

**Ek local "alag rakho" niyam aksar bas kisi mashhoor number ko khiska deta hai.**
