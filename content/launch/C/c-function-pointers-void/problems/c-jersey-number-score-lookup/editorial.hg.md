## Samasya

**Structs ke sorted array mein di hui id wala record bsearch se kaise dhoondho?**

```text
Input   Output
3 2     40 2
18 40   none
7 25
45 90
18
50
```

Sort ke baad ids 7, 18, 45 hain. 18 ki search doosra element lautati hai; 50 nahi hai, to NULL milta hai.

## Samasya samjho

- Key sirf ek `int` hai, elements poore structs hain.
- Comparator ka pehla argument hamesha key hota hai.
- Jagah hai mila hua pointer minus array ki shuruaat, plus ek.

> **Note:** pointer use karne se pehle NULL check karo.

## Hal tak pahuncho

### Example 1: dono siron wali keys

Ids -2100000000, 0 aur 2100000000 lo aur aakhri dhoondho. Beech wali id 0 chhoti hai, to comparator 1 deta hai aur search right jaati hai. 2100000000 jagah 3 par milti hai. Pehli dhoondhne par -1 aata hai aur search left jaati hai.

**Kyun ye example?** subtraction se compare karne par door wali ids mein search galat taraf ja sakti thi.

### Brute force

Har query mein poora array padho. n guna q yaani yahan 100 million steps lagte hain, aur sorted hone ka faayda nahi milta.

### Optimal

`cmp(key, elem)` likho: `key` se int padho, `elem` se struct, aur `(k > p->id) - (k < p->id)` lautao. `bsearch` ko `id` ka address, array, length, ek element ka size aur `cmp` do. 10000 players par lagbhag 14 comparisons lagte hain aur element ka address ya NULL milta hai.

## Code likho

Input padho, `findPlayer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: key ko `struct Player *` samajhna, ya arguments ulte order mein likhna.

**bsearch mein key pehle aati hai.**
