Nested JSON orders se ek seedhi table banao jisme **har item ki ek row** ho, aur order ka apna data har row par dohraaya ho.

Ek feed mill dairy cooperative ko aise orders bhejti hai, aur accountant sheet mein kaam karti hai:

```
{"id": 71, "buyer": {"centre": "Rampur", "contact": {"name": "Asha"}},
 "tags": ["urgent", "cash"],
 "items": [{"sku": "CF", "bags": 4}, {"sku": "MM", "bags": 1, "tax": {"rate": 5}}]}
```

**`flatten(orders, each)` likho.** `orders` orders ki list hai. `each` us list ka naam hai jisse rows banti hain (yahan `items`), hamesha order ke sabse upar wale level par.

- Object ke andar ke field ka column naam dots se juda hota hai, kisi bhi gehraai tak, items ke andar bhi: `buyer.contact.name`, `items.tax.rate`.
- `each` list ka har element ek row deta hai, kram mein. Wo list khaali ho, `null` ho ya ho hi nahi, tab bhi order **ek** row deta hai, bina item columns ke.
- Baaki har list mein sirf shabd hote hain. Wo `; ` se judi ek cell banti hai, yahan `urgent; cash`. Khaali list `""` banti hai.
- Khaali object koi column nahi deta. Baaki values jaisi hain waisi rehti hain: `0`, `false`, `""` aur `null` bhi.

**`(columns, rows)` return karo:**

- `columns`: **kisi bhi** row mein aane wala har column naam, ek baar, us kram mein jo `sorted` deta hai.
- `rows`: lists ki list, har ek `columns` jitni lambi. Jo cell row mein nahi hai wo `None` hai.
