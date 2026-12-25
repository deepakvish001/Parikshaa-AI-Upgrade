## Samasya

**Zyada se zyada `d` jagah door wale bill pairs gino jinka jod `m` se divide ho.**

```text
Input           Output
5 10 2          2
13 25 7 45 17
```

Remainders 3, 5, 7, 5, 7 hain. 3 ko 7 chahiye aur 5 ko 5. 2 jagah ke andar har tarah ka ek pair hai.

## Samasya samjho

- `d` positions ke faasle ki limit hai, rakam ki nahi.
- Sirf `m` se divide karne ke baad bacha hua matter karta hai.
- Pairs ki ginti 5 billion ke paas ja sakti hai.

> **Note:** Remainder 0 ka saathi 0 hai, jise extra `% m` sambhalta hai.

## Hal tak pahuncho

### Example 1: jo saathi abhi abhi bahar gaya

`m = 5`, `d = 1` aur bills 4, 6, 9 lo. Bill 6 ko remainder 4 chahiye aur 4 milta hai, ek pair. Bill 9 se pehle 4 bahar jaata hai. Bill 9 ko remainder 1 chahiye aur 6 milta hai, ek aur pair. Jawab 2.

**Kyun ye example?** Bills 4 aur 6 window me aate aur jaate waqt ek-ek baar sambhalte hain.

### Brute force

Har bill ko agle `d` bills me se har ek me jodo. `d` jab `n` ke paas ho to karib 5 billion jod.

### Optimal

`(a + b)` `m` se tabhi divide hota hai jab `a` ka remainder `(m - r) % m` ho, jahan `r` `b` ka remainder hai. To rakho ki pichhle `d` bills me har remainder kitni baar hai. Bill `j` par pehle bill `j - d - 1` nikaalo, phir saathi ki ginti jawab me jodo, phir bill `j` daalo. Har bill par constant time.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chemist-two-bills-round-amount-run]]

Time complexity O(n + m) hai aur extra space O(m) hai.

Aam galti: jawab `int` me rakhna.

**Saathi remainder se gino, aur purane ko bhool jao.**
