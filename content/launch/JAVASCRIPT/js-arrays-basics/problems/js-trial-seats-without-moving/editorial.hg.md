## Samasya

**Kuch items badlo aur purana array bhi bacha rahe, ye kaise karte hain?**

```text
Input            Output
3 2              anu bela chand
anu bela chand   anu bela chand
try 2 2          chand bela anu
keep 1 3
```

Pehli call seat ko khud se swap karti hai, isliye draft aur plan same hain. Doosri dono sire swap karti hai aur keep hoti hai.

## Samasya samjho

- `try` ke baad current plan bilkul pehle jaisa rehna chahiye.
- `keep` mein aage se draft hi use hota hai.

> **Note:** `const` naam ko naya array dene se rokta hai, array ke items badalne se nahi.

## Hal tak pahuncho

### Example 1: kagaz par ek swap

Maan lo `seats` `p q r s` hai. Copy `[...seats]` doosra array hai jisme `p q r s` hai. Copy ke index 1 par `seats[3]` likho aur index 3 par `seats[1]`. Copy `p s r q` hai, aur `seats` ab bhi `p q r s`.

**Kyun ye example?** badlav ke baad dono array alag hain, matlab sach mein do array hain.

### Brute force

Khali array banao aur har seat ka sahi name ek ek karke push karo. Sahi hai, par copy karne se lamba.

### Optimal

Array variable mein reference hota hai. `[...seats]` same items wala naya array banata hai. Naye ko badlo, aur dono names purane se padho taaki koi kho na jaye.

## Code likho

Input padho, `trySwap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `const draft = seats` likh kar `draft` badalna; current plan bhi saath mein badal jaata hai.

**Naya naam naya array nahi hota.**
