## Samasya

**`int` array ke blocks ko kaise khisakayein aur copy karein ki values na khoyein aur array ke bahar na jaayein?**

```text
Input       Output
5 3         8
4 8 2 9 5   0 0 8 2 0
I 1 2 0
P 3
D 0 1 0
```

Position 1 par do zero daalne se `2 9` ka kuch hissa bahar chala jaata hai aur `4 0 0 8 2` bachta hai. Phir pehla score hatta hai aur end mein 0 aata hai.

## Samasya samjho

- `memmove` ko di gayi length bytes mein hoti hai: cells guna `sizeof *score`.
- `k` se koi bhi hisaab karne se pehle use `n - p` tak ghatao.

> **Note:** board ka size fixed hai, isliye kuch na kuch hamesha girta ya bharta hai.

## Hal tak pahuncho

### Example 1: end ke paas insert

Board `5 6 7 8`, position 2 par value 2 ke 3 cells daalo. Position 2 se sirf do jagah hain, to `k` 2 ban jaata hai. Bachne wale cells `4 - 2 - 2 = 0` hain, aur `memmove` kuch nahi khisakata. Loop do baar 2 likhta hai, aur board `5 6 2 2` hai.

**Kyun ye example?** bina ghatae, khisakne wali length negative ho jaati.

### Brute force

Ek jagah khisakao, `k` baar. Har shift poori tail par chalta hai, to ek insert ki keemat ek lakh cells ke ek lakh shifts tak ho sakti hai.

### Optimal

Nikalo ki kitne cells bachte hain, `n - p - k`, aur unhe `memmove` se ek baar khisakao, jo purani aur nayi jagah overlap hone par bhi sahi hai (`memcpy` nahi). Phir khaali jagahon ko loop se bharo. `memset` ek byte dohrata: `v = 1` par har cell 16843009 ban jaata.

## Code likho

Input padho, `insert_cells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per operation hai aur extra space O(1) hai.

Aam galti: `sizeof` bhoolna, ya 0 ke alawa value ke liye `memset` lagana.

**Overlap ke liye `memmove`, values ke liye loop, aur ginti bytes mein.**
