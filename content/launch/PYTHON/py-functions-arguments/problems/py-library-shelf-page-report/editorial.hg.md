## Samasya

**Kitni bhi values lene wala function kaise likhein, aur use list kaise dein?**

```text
Input                Output
2                    maths 3 430 250
maths 3 100 250 80   poetry 0 0 0
poetry 0             ALL 3 430 250
```

Maths line `shelf_report("maths", 100, 250, 80)` call karti hai, to 3 books, 430 pages aur 250. Poetry call mein pages hain hi nahi, to har number 0.

## Samasya samjho

- Books ki ginti har call mein badalti hai aur 0 bhi ho sakti hai.
- `combined` ko kai lists milti hain, har shelf ki ek.

> **Note:** function ke andar `pages` ek tuple hai, caller ne chahe kaise bhi diya ho.

## Hal tak pahuncho

### Example 1: do chhoti shelves saath mein

Shelves `[10, 20]` aur `[5]` hon. `combined` ko ye do lists ke tuple ki tarah milti hain. Khaali list ko dono se extend karne par 10, 20, 5 aata hai. Call `shelf_report("ALL", *everything)` wahi hai jo `shelf_report("ALL", 10, 20, 5)`, to answer 3 books, 35 pages, sabse moti 20.

**Kyun ye example?** star ke dono kaam dikhte hain, ikattha karna aur kholna.

### Brute force

`combined` ke andar do loops se ginti dobara likh sakte ho. Kharcha wahi hai, har book ek baar, par ab khaali case do jagah sahi rakhna padega aur aage ka har badlav do baar karna padega.

### Optimal

Header mein `*pages` bache saare arguments ek tuple mein jama karta hai, to us par `len`, `sum` aur `max` chalte hain. Kuch na ho to `max` error deta hai, isliye `default=0` do. Sab shelves ke liye ek nayi list banao aur use star se usi function mein kholo. Nayi list se caller ki shelves waisi hi rehti hain.

## Code likho

Input padho, `shelf_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total books) hai aur extra space O(total books) hai.

Aam galti: list ko bina star ke bhejna, tab function ko ek hi argument dikhta hai jo list hai.

**Ek star definition mein jama karta hai aur call mein kholta hai.**
