## Samasya

**K tak ke wo sizes k gino jinke liye p^e, C(n, k) ko divide karta hai.**

```text
Input       Output
1           4
12 12 5 1
```

`C(12, k)` 5 ka multiple tab hai jab base 5 me 12 se `k` ghatane me borrow lage. Base 5 me 12, `22` hai, to `k` ka aakhri digit 3 ya 4 hona chahiye: `k = 3, 4, 8, 9`.

## Samasya samjho

- `C(n, k)` bahut bada ho sakta hai, isliye use kabhi compute nahi karte.
- `p` use kitni baar divide karta hai, ye base `p` me `n − k` ke borrows ki ginti hai (Kummer).
- `k`, 0 se `K` tak, dono shamil.

> **Note:** p 10^9 tak hai to ek digit ke billion choices hain, isliye choices blocks me gine jaate hain.

## Hal tak pahuncho

### Example 1: base 2 me do borrows

`n = 4` (binary `100`), `p = 2`, `e = 2` lo. `k = 1` par sabse chhota digit borrow leta hai, aur borrow agle digit tak jaata hai: 2 borrows, aur `C(4, 1) = 4`. `k = 2` par 1 borrow hai. To neat sizes 1 aur 3 hain.

**Kyun ye example?** Isse dikhta hai ki ek borrow agla borrow paida kar sakta hai, chahe k ka wo digit 0 ho.

### Brute force

Har k ke liye Legendre formula K·log n leta hai, jo K ke 10^18 ke paas naamumkin hai.

### Optimal

`n` ke digits chhote se bade tak padho aur `k` ka digit `d` chuno. Borrow bahar tab jaata hai jab `d + borrow > a`, jahan `a`, `n` ka digit hai. To digits do blocks me bant jaate hain, `0..a−borrow` aur baaki. Har block phir `K` ke digit se chhote, barabar aur bade me bant ta hai. Chhota matlab `k` ab tak chhota, bada matlab bada, barabar matlab purana nateeja, kyunki upar ke digits zyada bhaari hain. Borrows `e` tak gino. Ant me `k ≤ K` aur `e` borrows wale states lo. Agar `e`, `n` ke digits ki ginti se chhota nahi, to jawab 0 hai. Beech ki ginti 64 bit se bahar ja sakti hai, par jawab nahi, isliye unsigned arithmetic safe hai.

## Code likho

Input padho, `countSizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:survey-groups-pack-into-bundle-run]]

Time complexity O(t · L^2), L is the number of base p digits of n hai aur extra space O(L) hai.

Aam galti: ye bhoolna ki borrow agle digit tak jaata hai.

**C(n, k) ka p^e se divide hona borrows ka sawaal hai, aur borrows digit DP hain.**
