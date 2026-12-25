## Samasya

**Drum graph ke strongly connected groups gino aur sabse bade ka size batao.**

```text
Input   Output
6       3 3
2 3
3 3
1 1
5 5
4 6
6 6
```

1 se 2 aur 3, 2 se 3, aur 3 se 1 tak sandesh jaata hai, to ye ek party hai. Gaon 4 aur 5 ek doosre ko sunte hain. Gaon 6 akela hai.

## Samasya samjho

- `i` se `l[i]..r[i]` ke har gaon tak ek one-way road hai.
- Gaon apne tukde me ho ya na ho, parties nahi badalti.
- Roads 3.6·10^9 tak ho sakti hain, to unhe store nahi kar sakte.

> **Note:** Party ka padosi gaon ka block hona zaroori nahi.

## Hal tak pahuncho

### Example 1: gap wali party

3 gaon lo: gaon 1 sirf 3 me sunai deta hai, gaon 2 sirf 2 me, gaon 3 sirf 1 me. Gaon 1 aur 3 seedhe ek doosre tak pahunchte hain, aur gaon 2 kisi aur tak nahi. Parties {1,3} aur {2} hain, jawab 2 aur 2, haalanki 1 aur 3 padosi nahi.

**Kyun ye example?** Isse dikhta hai ki sirf padosi gaon dekhna ya block maanna galat hai.

### Brute force

Har gaon se saare tukdon par search karo. Lambe tukdon me ye karib n^3 steps hai, dhyan se bhi n^2, 60000 ke liye limit se bahut bahar.

### Optimal

Kosaraju ek depth-first pass se gaon ko finish time ke order me rakhta hai, phir ulte graph par ulte order me groups ikattha karta hai. Dono pass sirf ek unvisited padosi maangte hain. Pehle pass me visited gaon ko skip karne wala union-find `l[u]` par ya uske baad ka pehla unvisited gaon deta hai. Doosre pass me aisa unvisited `i` chahiye jisme `l[i] <= x <= r[i]`. Gaon ko `l` se sort karo; `l <= x` wale ek prefix hain. Us order me `r` par max tree sabse baayan `r >= x` dhoondta hai, jo tabhi ginti me hai jab prefix ke andar ho. Liye gaye gaon 0 kar do.

## Code likho

Input padho, `drumGroups` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drums-heard-along-a-stretch-of-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: saari roads banana, ya sirf tukde ke do siron wali roads rakhna.

**Search ko padosi ek ek karke chahiye, to edges ki range ka jawab data structure de sakta hai.**
