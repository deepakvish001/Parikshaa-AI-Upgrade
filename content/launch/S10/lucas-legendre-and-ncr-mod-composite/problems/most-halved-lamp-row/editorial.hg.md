## Samasya

**Row `n` ke kisi number ko divide karne wali `p` ki sabse badi power nikaalo, aur pehli position jahan wo milti hai.**

```text
Input   Output
3       2 1
4 2     2 1
9 3     0 0
5 7
```

Base 2 me `4` matlab `100`. Top digit ke neeche do places hain aur neeche koi digit 1 nahi, to depth 2 aur diya `0 + 1 = 1`.

## Samasya samjho

- `C(n, k)` me `p` ka exponent base `p` me `k + (n − k)` jodne ke carries ki ginti hai.
- `k` hum chunte hain, to carry kahan ho ye bhi hum chunte hain.
- `n` `10^18` tak hai aur tests 20000.

> **Note:** Top place se carry nahi nikal sakta, kyunki jod theek `n` hai.

## Hal tak pahuncho

### Example 1: aisa number jiska neeche ka digit atka hai

`p = 3` aur `n = 17 = (1,2,2)` lo. Neeche ke dono digits 2 hain, to carry shuru hi nahi hota: depth 0. Ab `n = 12 = (1,1,0)` lo. Sabse neeche ka digit 0 carry de sakta hai aur uske upar wala bhi. Depth 2 aur `k = 12 mod 9 + 1 = 4`. Sach me `C(12, 4) = 495 = 9 · 55`.

**Kyun ye example?** Isme ek band row bhi dikhti hai aur aisi row bhi jahan best diya `p` ki power nahi hai.

### Brute force

Row ka har number banao aur jab tak ho `p` se divide karo. Row me `10^18` entries hain, to ye chal hi nahi sakta.

### Optimal

Place `i` se carry tabhi nikalta hai jab `k mod p^(i+1)`, `n mod p^(i+1)` se bada ho. Agar place `i` tak `n` ke saare digits `p − 1` hain to ye namumkin hai. Pehle chhote digit ke upar, top se neeche har place ek saath carry de sakta hai. To depth `L − j` hai, jahan `L` top digit ke neeche ke places hain aur `j` shuru ke `p − 1` digits ki lambai. Sabse chhota `k` place `j` par digit se ek zyada leta hai aur uske upar `L − 1` tak `n` ke digits copy karta hai. Ye `(n mod p^L) + 1` ke barabar hai. Depth 0 ho to jawab diya 0 hai.

## Code likho

Input padho, `deepestSplit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:most-halved-lamp-row-run]]

Time complexity O(log n) per test hai aur extra space O(1) hai.

Aam galti: maan lena ki diya `p^j` hi sabse gehra hai. `n = 12`, `p = 2` me diya 1 ki ginti 12 hai, depth 2, par diya 5 ki ginti 792 hai, depth 3.

**Row ki sabse gehri entry sirf `n` ke digits se padh li jaati hai.**
