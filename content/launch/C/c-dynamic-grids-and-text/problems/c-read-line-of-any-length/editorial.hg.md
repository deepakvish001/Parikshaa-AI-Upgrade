## Samasya

**Jab koi na bataye ki line kitni lambi hogi, to poori line kaise padhein?**

```text
Input         Output
Race starts   11 R s new
Go Red        6 G d new
Go Red        6 G d same
              0 - - new
.             4
              Race starts
```

`Go Red` do baar aata hai, to doosra `same` hai. Khaali line ki length 0 hai aur do `-`. `Race starts` mein 11 characters hain aur wahi sabse lambi hai.

## Samasya samjho

- Newline line khatam karta hai aur uska hissa nahi hai.
- Khaali line bhi asli line hai; sirf poore input ke ant par `NULL` aata hai.

> **Note:** har call ko naya block dena hai, kyunki program ke paas pichhli line abhi bhi hai.

## Hal tak pahuncho

### Example 1: do baar badhne wala block

Maano block 4 jagah se shuru hota hai aur line `victory` hai. `v`, `i`, `c` teen jagah bharte hain; ek zero ke liye bachi hai. `t` se pehle block double hokar 8 ka hota hai. Ab `t`, `o`, `r`, `y` fit hote hain, aur zero aakhri jagah par jaata hai.

**Kyun ye example?** isse dikhta hai ki aakhri zero ko bhi jagah chahiye.

### Brute force

Har character par `realloc` se ek byte aur maango. Sahi hai, par har call poori line copy kar sakti hai, jo length ke square tak pahunch sakta hai.

### Optimal

Pehla character padho; agar wo `EOF` hai to koi line nahi. Warna length aur capacity rakho. Jab tak character newline ya `EOF` nahi, uske aur zero ke liye jagah pakki karo, na ho to double karo, aur store karo. String ko `'\0'` se band karke return karo. Doubling mein har character kul milakar kuch hi baar copy hota hai.

## Code likho

Input padho, `read_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 1024 characters jaisa fixed array, jo lambi line ko kaat ya tod deta hai.

**Size pata na ho to chalte chalte block badhao aur zero ke liye ek jagah rakho.**
