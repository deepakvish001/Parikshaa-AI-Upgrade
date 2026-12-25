## Samasya

**Sabse bada peg `k ≤ K` nikaalo jahan `C(n, k)`, `p` se divide nahi hota, aur wo value modulo `p`.**

```text
Input   Output
3 5     8 2
13 9    5 2
10 7    24 1
24 24
```

`p = 5` par `n = 13` matlab `(2,3)` aur `K = 9` matlab `(1,4)`. Pehla digit 1 aur doosra `min(3, 4) = 3`, to `k = 8` aur nishaan `C(2,1) · C(3,3) = 2`.

## Samasya samjho

- `n`, `K` aur `k` ko base `p` me likho.
- `C(n, k) mod p` digit places par `C(n_i, k_i)` ka product hai.
- Koi factor zero tabhi hai jab `k_i > n_i`; warna wo `p` se divide nahi hota.

> **Note:** Tests 20000 tak hain aur `n` `10^18` tak, to pegs ek-ek karke nahi dekh sakte.

## Hal tak pahuncho

### Example 1: digit jo jaldi kat jaata hai

`p = 5`, `n = 38 = (1,2,3)` aur `K = 27 = (1,0,2)` lo. Upar ka digit 1, abhi `K` ke barabar. Agla `min(2, 0) = 0`, ab bhi barabar. Aakhri `min(3, 2) = 2`. To `k = 27` aur nishaan `C(1,1) · C(2,0) · C(3,2) = 3`.

**Kyun ye example?** Har digit ya to limit se milta hai ya `n` se kat-ta hai, to dono chunav dikhte hain.

### Brute force

`K` se shuru karke neeche jao jab tak value zero na rahe. Row `2^59` me 0 aur aakhir ke beech har peg zero hai, to karib `10^17` steps lagte hain.

### Optimal

Peg kaam ka tabhi hai jab `k` ka har digit `n` ke digit se chhota ya barabar ho. Digits upar se chuno. Jab tak chune digits `K` jaise hain, `min(n_i, K_i)` lo. Jaise hi koi digit `K_i` se chhota hua, neeche ke saare digits azaad hain, to `n_i` lo. Zero hamesha allowed hai, to peeche kabhi nahi jaana padta. Har digit binomial ke liye `p` se neeche ke factorials pehle bana lo.

## Code likho

Input padho, `lastPeg` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:last-allowed-peg-on-dial-run]]

Time complexity O(p + t · log n · log p) hai aur extra space O(p) hai.

Aam galti: har place par `min(n_i, K_i)` lena, chahe `k` pehle hi `K` se chhota ho chuka ho.

**Prime modulo me binomial base `p` ke digits se ek-ek karke tay hota hai.**
