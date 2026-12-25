## Samasya

**List ko ek hi chakkar mein badla, badhaya aur ghataya kaise jaaye?**

```text
Input          Output
5 5            5
0 -1 13 -1 4   5 5 3 3 4
```

Pehle do cards hat jaate hain. 13 bant kar 5, 5 aur 3 banta hai, aur uske baad wala ditto 3 copy karta hai, jo ab uske pehle hai.

## Samasya samjho

- Joda gaya card dobara padhna zaroori hai, kyunki wo ab bhi `cap` se bada ho sakta hai.
- Ditto pehle wale ban chuke card ko dekhta hai, input ko nahi.

> **Note:** `add` naya element cursor ke theek pehle rakhta hai, isliye agla `next()` use chhod deta.

## Hal tak pahuncho

### Example 1: ek bada card

`cap` 4 aur card 9 lo. `next()` 9 deta hai, to `set(4)` aur `add(5)`. Cursor ab 5 ke baad hai. `previous()` us par se wapas aata hai. `next()` 5 deta hai: `set(4)`, `add(1)`, `previous()`. `next()` 1 deta hai, jo rehta hai. Line 4 4 1 hai.

**Kyun ye example?** `previous()` ke bina card 5 zyada bhara reh jaata.

### Brute force

Index se loop chalao aur `get(i)`, `set(i, x)`, `add(i + 1, x)`, `remove(i)` call karo. `LinkedList` ko har call par index `i` tak chalna padta hai, 50000 steps tak, to 100000 cards par billions steps lagte hain.

### Optimal

`cards.listIterator()` lo. `next()` se card padho. Zero ya bina pehle card wale ditto ke liye `remove()`, number badalne ke liye `set`, aur baantne ke liye `add` phir `previous()`. Ditto ke liye aakhri ban chuka number yaad rakho. Har step constant time hai.

## Code likho

Input padho, `tidy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + cards made) hai aur extra space O(1) hai.

Aam galti: `add` ke baad `previous()` bhool jaana, jisse bade card ka baaki hissa check hi nahi hota.

**`ListIterator` wahin badalta hai jahan khada hai, isliye index se dhoondhna nahi padta.**
