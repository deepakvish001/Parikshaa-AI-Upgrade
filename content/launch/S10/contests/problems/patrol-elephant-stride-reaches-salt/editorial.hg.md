## Samasya

**`L` tak wo chaalein gino jinse haathi post `x` par rukta hai.**

```text
Input   Output
12 3    8
4 12    24
0 24    4
5 12
```

`n = 12` aur `x = 4` me sirf 3 se divide hone wali chaalein post chookti hain, kyunki unke rukne 3 ke multiples hain.

## Samasya samjho

- Chaal `s` ke rukne `0, s, 2s, ...` modulo `n` hain.
- `x = 0` par hamesha pahunchte hain.
- `n` se badi chaalein bhi gini jaati hain.

> **Note:** Jawab `s` par sirf `gcd(s, n)` ke zariye depend karta hai.

## Hal tak pahuncho

### Example 1: 18 posts ki ring

`n = 18 = 2 · 9` aur `x = 6` lo. `x` me 2 ki power `n` jitni hi hai, to 2 free hai. `x` me 3 ki power 1 hai par `n` me 2, to `s`, 9 se divide nahi honi chahiye. `L = 20` tak chaal 9 aur 18 fail hoti hain, to jawab 18 hai.

**Kyun ye example?** Isse dikhta hai ki mana number kisi prime ki power bhi ho sakta hai.

### Brute force

`L` tak har chaal ke liye ring par chalo. `L`, `10^18` tak hai to ye kabhi khatam nahi hota.

### Optimal

Haathi theek `g = gcd(s, n)` ke multiples par rukta hai, to `s` tab chalti hai jab `g`, `x` ko divide kare. `n` ko ek baar trial division se factorise karo. Kisi prime `p` ke liye agar `x` aur `n` ki saanjhi power `p^e`, `n` ki power se kam hai, to `s`, `p^(e+1)` se divide nahi honi chahiye. `L` tak bina in divisors wale numbers inclusion-exclusion se gino. Saare products `n` ko divide karte hain, to overflow nahi hota.

## Code likho

Input padho, `countStrides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:patrol-elephant-stride-reaches-run]]

Time complexity O(√n + q · 2^k), k is the number of distinct primes of n, at most 11 hai aur extra space O(2^k) hai.

Aam galti: `p` ka har multiple mana karna, ya sirf `n` se coprime chaalein ginna.

**Ring par `s` ka kadam asal me `gcd(s, n)` ka kadam hai.**
