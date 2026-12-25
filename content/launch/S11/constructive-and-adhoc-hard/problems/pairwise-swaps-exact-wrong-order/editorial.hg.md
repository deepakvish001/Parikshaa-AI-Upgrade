## Samasya

**Tiles ke disjoint pairs badlo taaki theek K pairs ulte kram me hon.**

```text
Input   Output
1       6 4 3 2 5 1 7
7 12
```

6 4 3 2 5 1 7 do exchange se banta hai aur isme 12 ulte pairs hain. Teen tiles me theek 2 kabhi nahi ho sakte.

## Samasya samjho

- Har jagah zyada se zyada ek pair me hai, to exchange dobara karne par row wapas aa jati hai.
- Sabse badi ginti `n(n−1)/2` hai, ulti row.
- `K` ko 64 bits chahiye.

> **Note:** K inversions wala koi aam permutation yahan kaafi nahi, kyunki wo exchanges se bana ho ye zaroori nahi.

## Hal tak pahuncho

### Example 1: chhe ka block

n = 6 aur K = 12 lo. Paanch ka block zyada se zyada 10 tak jata hai, to sire badlo: 2·6 − 3 = 9 milte hain aur andar ke chaar ke block ke liye K = 3 bachta hai. Teen ke block ka maximum teen hai, to ek sira chhodo aur us block ke sire badlo: 3. Row 6 4 3 2 5 1 hai.

**Kyun ye example?** Isme dono chaalein aati hain, sira chhodna aur sire badalna.

### Brute force

Disjoint pairs ka har set try karo. Unki ginti 2^n se tez badhti hai.

### Optimal

Length L ke block ke sire badalne se 2L−3 ulte pairs bante hain, aur andar kuch bhi ho ye nahi badalta. K ek chhote block me aa jaye to daayan sira chhod do. Warna sire badlo aur length L−2 ka andar wala block K − (2L−3) ke saath solve karo. Chhote cases me ek gayab value dikhti hai: odd L ≥ 3 par max−1 namumkin hai, kyunki poori ulti row ke paas wali rows 2 ya zyada kam karti hain. To rule ko us gaddhe me sira nahi chhodna. Length 4 ke block me K = 2 (2 1 4 3) aur K = 4 (3 4 1 2) bhi seedhe likhne padte hain. Inke saath baaki har K mil jata hai.

## Code likho

Input padho, `pairSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pairwise-swaps-exact-wrong-ord-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: maximum tak har K ko mumkin maanna, ya jab bhi fit ho greedy exchange kar dena.

**Chhote block par recursion se banao, aur exceptions chhote sizes par brute se dhoondho.**
