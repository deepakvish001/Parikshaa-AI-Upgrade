## Samasya

**Wo weighing notes rakho jo ek saath sach ho sakte hain, aur unse difference wale sawaalon ke jawab do.**

```text
Input     Output
4 6       ?
1 1 2 5   3
2 1 3     -3
1 3 2 2   1
2 1 3
1 1 3 9
2 3 1
```

Note 1 kehta hai dibba 2, dibbe 1 se 5 gram bhaari hai. Note 3 kehta hai dibba 2, dibbe 3 se 2 gram bhaari hai. To dibba 3, dibbe 1 se 3 gram bhaari hai, aur 9 kehne wala note phenkna padta hai.

## Samasya samjho

- Note sirf usse pehle rakhe notes ke against check hota hai.
- Dobara aaya note jo sahi hai, rakha jaata hai.
- Phenka hua note kuch nahi badalta.

> **Note:** Jude dibbon ke weight pata hona zaroori nahi. Sirf group ke andar ke difference tay hain.

## Hal tak pahuncho

### Example 1: do group jo ek ban jaate hain

Dibba 2, dibbe 1 se 4 bhaari hai, aur dibba 4, dibbe 3 se 1 bhaari. Ab note kehta hai dibba 3, dibbe 2 se 10 bhaari hai. To dibba 4, dibbe 1 se 4 + 10 + 1 = 15 bhaari hai.

**Kyun ye example?** Isse dikhta hai ki do group jodte waqt dono dibbon ki apne root se doori lagani padti hai.

### Brute force

Notes ko edges rakho aur har line par group search karo. 30000 lines aur bade groups me karib 900 million steps hote hain.

### Optimal

Har dibbe ke liye `extra` rakho, uska weight minus parent ka weight. `find` root tak jaata hai, phir waapas aate hue inhe jodta hai, taaki raste ka har dibba seedha root ko point kare. Roots `ra` aur `rb` ke beech note ho to `extra[rb] = extra[a] + w - extra[b]` rakho. Agar dono pehle se ek group me hain, to difference `extra[b] - extra[a]` hai; kuch aur kehne wala note phenka jaata hai. Alag roots wale sawaal ka jawab nahi hota.

## Code likho

Input padho, `weighBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:factory-weighing-notes-that-cl-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: roots ko sirf `w` se jodna aur `a` aur `b` ke offsets bhool jaana.

**Disjoint set union parent ke saath parent se difference bhi rakh sakta hai.**
