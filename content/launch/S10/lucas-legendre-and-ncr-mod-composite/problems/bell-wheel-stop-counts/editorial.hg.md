## Samasya

**Har remainder ke liye gino ki kitne `k` par `C(n, k) mod p` utna hai.**

```text
Input   Output
4 3     1 4 0
```

Base 3 me `4` matlab `(1,1)`. `k` ka har digit 0 ya 1 hai aur har factor 1, to chaar turns teeli 1 par. Paanchva teeli 0 par.

## Samasya samjho

- `C(n, k) mod p` base `p` ke digits par `C(n_i, k_i)` ka product hai.
- Koi `k_i`, `n_i` se bada ho to value 0 hai.
- Warna har factor non-zero hai, aur product bhi.

> **Note:** `n` `10^18` tak hai, to row likh nahi sakte, par `p` 500 se bada nahi.

## Hal tak pahuncho

### Example 1: base 5 me do digits

`p = 5` aur `n = 7 = (1,2)` lo. Digit 2 ke factors 1, 2, 1 hain, to 1 tak do raaste aur 2 tak ek. Digit 1 ke factors 1, 1 hain. Milakar 1 tak chaar raaste aur 2 tak do. Ye 8 me se 6 turns hain, to teeli 0 ko 2.

**Kyun ye example?** Ek digit me 1 ke alawa factor hai, to products teeliyon ke beech ghoomte hain.

### Brute force

Row `n` modulo `p` banao aur gino. Iske liye karib `n²` kaam chahiye, `10^18` par namumkin.

### Optimal

`ways[x]` rakho: ab tak ke digits ke kitne chunav ka product modulo `p`, `x` hai, `x` = 1 se `p − 1`. Shuru me 1 par ek raasta. `n` ke digit `d` ke liye har `x` ko `j` = 0 se `d` tak har `C(d, j)` se jodo. `d < p` hai, to ye binomials modulo `p` zero nahi, aur `p` tak ki Pascal table se milte hain. Ek digit me zyada se zyada `p²` steps. Aakhir me teeli 0 ko `n + 1` minus baaki ka jod milta hai.

## Code likho

Input padho, `stopCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bell-wheel-stop-counts-run]]

Time complexity O(p² · log n / log p) hai aur extra space O(p²) hai.

Aam galti: digit steps ke andar teeli 0 ginna aur wo chunav kho dena jahan koi ek `k_i` bada hai. Aakhir me ghatane se ye galti nahi hoti.

**Prime modulo me Pascal ki poori row har digit ki chhoti rows ka product hai.**
