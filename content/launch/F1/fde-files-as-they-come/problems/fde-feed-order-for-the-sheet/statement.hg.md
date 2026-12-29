Ek feed mill dairy cooperative ko apne orders nested JSON mein deti hai. Accountant sheet mein kaam karti hai, aur use **har item ki ek row** chahiye, jisme order ka apna data har row par dohraaya ho, taaki wo filter kar sake aur jod sake. Ek order aisa dikhta hai:

```
{"id": 71, "buyer": {"centre": "Rampur", "contact": {"name": "Asha"}},
 "tags": ["urgent", "cash"],
 "items": [{"sku": "CF", "bags": 4}, {"sku": "MM", "bags": 1, "tax": {"rate": 5}}]}
```

**`flatten(orders, each)` likho.** `orders` orders ki list hai, `each` us list ka naam hai jisse rows banti hain (yahan `items`), jo hamesha order ke sabse upar wale level par hoti hai. `(columns, rows)` return karo.

- Object ke andar ke field ka column naam dots se juda hota hai: `buyer.contact.name`. Ye kisi bhi gehraai tak chalta hai, items ke andar bhi: `items.tax.rate`.
- `each` list ka har element ek row deta hai, list ke kram mein. Wo list khaali ho, `null` ho ya ho hi nahi, tab bhi order **ek** row deta hai, bina item columns ke. Order sheet se kabhi gayab nahi hona chahiye.
- Baaki har list mein sirf shabd hote hain. Wo ek cell banti hai, `; ` se judi hui, yahan `urgent; cash`. Khaali list `""` banti hai.
- Khaali object koi column nahi deta. Baaki saari values jaisi hain waisi rehti hain: `0`, `false`, `""` aur `null` bhi.
- `columns` mein har wo column naam hai jo **kisi bhi** row mein aata hai, ek baar, alphabet ke kram mein jaisa `sorted` deta hai.
- `rows` lists ki list hai, har ek `columns` jitni lambi. Jo cell row mein nahi hai wo `None` hai.
