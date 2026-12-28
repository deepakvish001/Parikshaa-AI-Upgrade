## Samasya

**Heads mein baantna theek karo taaki har head ko har shabd ka apna tukda mile.**

```text
Input     Output
1         1.00000000 3.00000000
1 2 2 2   3.00000000 9.00000000
1 2       4.00000000 8.00000000
3 4       8.00000000 16.00000000
```

Shabd (1, 2) aur (3, 4) hain. Head 0 ke paas 1 aur 3 hone chahiye, har shabd ka ek number, aur head 1 ke paas 2 aur 4.

## Samasya samjho

- Head ki table ki row `s` mein sirf shabd `s` ki row lag sakti hai.
- Har head ke paas shabd ke `r` aas paas wale numbers hain.
- Scale mein `r` lagta hai, yaani tukde ki lambai.

> **Note:** Galat aur sahi array ki shape ek hi hai. Sirf wahi test farq batata hai jo values dekhe, ya jo ek shabd badal kar dekhe.

## Hal tak pahuncho

### Example 1: ginti ke numbers

Do shabd, 0 1 2 3 aur 4 5 6 7, aur do heads. Abhi ka program head 0 ko (0, 1) aur (2, 3) deta hai, dono shabd 0 se. Uske paas (0, 1) aur (4, 5) hone chahiye.

**Kyun ye example?** Ginti ke numbers se turant dikhta hai ki value kis shabd se aayi.

### Brute force

Recipes, heads aur shabdon ke jodon par loop chalao aur formula se product jodo. Sahi hai, par loop ke andar loop chaar baar.

### Optimal

Pehle `(m, n, heads, r)` mein reshape karo, jo har shabd ko sirf tukdon mein kaatta hai. Phir `(m, heads, n, r)` mein transpose karo; ab numbers sach mein jagah badalte hain. Ek matrix product saari tables de deta hai.

## Code likho

Input padho, `head_tables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m n^2 d) hai aur extra space O(m n d + m heads n^2) hai.

Aam galti: Error hatne tak alag alag shapes aazmana. Kai galat kram bhi fit ho jaate hain, aur unmein se ek tab tak sahi hai jab tak batch mein ek hi recipe ho.

**Reshape kaatta hai, transpose jagah badalta hai; do axes badalne ke liye doosra chahiye.**
