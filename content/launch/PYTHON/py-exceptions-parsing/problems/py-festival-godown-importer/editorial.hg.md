## Samasya

**Stock badlaav ka section kaise load karein ki ek galat row koi nishaan na chhode, aur har koshish phir bhi gini jaaye?**

```text
Input               Output
10                  morning ok 2
[csv morning]       noon line 7 qty ValueError
diya,40             evening ok 0
rang,10             tally 2 1 4
[end]               diya 40
[kv noon]           rang 10
item=diya;qty=-15
item=rang;qty=ten
[end]
[csv evening]
[end]
```

`morning` 40 diye aur 10 rang jodta hai. `noon` mein pehli row theek hai par doosri mein `ten` hai, to dono hat jaati hain. `evening` mein rows nahi, 0 ke saath safal. Tally 2 safal, 1 fail, 4 rows.

## Samasya samjho

- 0 se neeche wala check usi section ki pehle wali rows bhi ginta hai.
- Refuse hua section naya item bhi nahi banata.
- `rows` mein galat row gini jaati hai, uske baad wali nahi.

> **Note:** sirf `pair` aur `qty` Python error se aate hain, isliye sirf unmein `from` lagta hai.

## Hal tak pahuncho

### Example 1: ek section mein do nikaasi

Stock mein 6 lamps hain. Section mein `lamp,-4` aur `lamp,-4`. Pehli row theek: `lamp` ko side dict mein 2 likhte hain, `stock` mein nahi. Doosri 2 dekhti hai, -2 ho jaata, to apni line par `stock` raise hota hai. `finally` 1 fail aur 2 rows ginta hai, aur `stock` mein abhi bhi 6.

**Kyun ye example?** ismein side dict aur usmein dekhna dono zaroori hain.

### Brute force

Poora stock copy karo, copy badlo, safal hone par wapas likho. Sahi hai, par copy ka kharcha stock jitna bada hota hai. Kareeb 20000 items aur 6000 se zyada chhote sections par ye das crore se zyada steps hain, aur deep copy aur bhi slow hai.

### Optimal

Ek dict `changed` rakho jismein sirf is section ke chhue items hon. Quantity pehle wahan dekho, phir `stock` mein. Loop ke baad `stock.update(changed)` hi wo ek pal hai jab data badalta hai, isliye pehle hua `raise` use chhuta nahi. `finally` block return aur raise dono par chalta hai: `return` se theek pehle set kiya flag batata hai ki kaunsa counter badhana hai.

## Code likho

Input padho, `load_section` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m log m) hai aur extra space O(items) hai.

Aam galti: har row turant `stock` mein likhna aur baad mein undo karne ki koshish; ek chhoota case stock bigaad deta hai.

**Alag taiyaar karo, ek baar commit karo, aur `finally` mein gino.**
