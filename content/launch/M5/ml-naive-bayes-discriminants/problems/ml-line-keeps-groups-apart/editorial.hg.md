## Samasya

**Wo ek direction dhoondho jis par label wale groups apni chaudai ke mukable sabse door hon.**

```text
Input     Output
1         0.996130 0.087894
4 2 2 1   4.529412
0 0       0.175788 2.431729
0 4
2 3
2 7
0 0 1 1
```

Means ka farq (2, 3) hai, par A pehle number par 1 aur doosre par 17 hai. Sabse achhi direction (2/1, 3/17) hai, length 1 par scale ki hui.

## Samasya samjho

- `B` har group ko uski rows ki ginti se weight deta hai.
- `w` ko scale karne ya palatne se `J` nahi badalta, isliye length aur sign ke liye rule chahiye.
- Print hone wale ratio mein bhi ridge `A` ka hissa hai.

> **Note:** Do groups hon to `B` ki ek hi direction hoti hai, aur jawab seedha `A^-1 (mean1 - mean0)` hai. Zyada groups par aisa chhota formula nahi hota.

## Hal tak pahuncho

### Example 1: diagonal matrices

A = diag(4, 1) aur B = diag(8, 3) lo. Axes par J 2 aur 3 hai. L diag(2, 1) hai, aur badla hua matrix diag(8/4, 3/1) = diag(2, 3). Uska sabse bada eigenvector doosra axis hai. Akela B pehla axis chunta.

**Kyun ye example?** Ye dikhata hai ki groups ke beech sabse zyada doori wali direction zaroori nahi ki sabse achhi ho.

### Brute force

Har axis se shuru karke baar baar `A^-1 B` se multiply karo. Pahunch jaata hai, par jab do directions lagbhag barabar achhi hon to dheere.

### Optimal

`A = L L^T` ke saath `u = L^T w` rakho. Tab `J = u^T M u / u^T u` hai, jahan `M = L^-1 B L^-T`. Ye `M` symmetric hai, isliye `eigh` chalega, aur aakhri eigenvector sabse achha hai. `L^T w = u` solve karo, length 1 karo aur sign theek karo.

## Code likho

Input padho, `best_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d^2 + d^3) hai aur extra space O(n · d) hai.

Aam galti: `inv(A) @ B` ko `eigh` mein dena. Matrix symmetric nahi hai, `eigh` uska ek hi hissa padhta hai, aur bina warning ke galat line milti hai.

**Space ko tab tak badlo jab tak groups gol na ho jaayen, sabse lambi direction lo, aur wapas aao.**
