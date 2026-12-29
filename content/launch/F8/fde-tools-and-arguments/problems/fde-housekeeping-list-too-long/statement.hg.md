"Kaunse rooms abhi saaf hone baaki hain?" Ek Sunday ko tool ne model ko 400 rows de di, lambe notes ke saath. Chat model ki limit se bahar chali gayi. Jaldi mein ek fix laga jo text ko 4,000 characters ke baad kaat deta tha, row ke beech mein hi, aur phir model ne manager ko bataya ki sirf 31 rooms bache hain.

**`fit_rows(rows, start, limit)` likho.** `rows` poori list hai, har row ek dict hai jisme `"id"` hai. Wo hissa return karo jo index `start` se shuru hota hai:

`{"rows": [...], "total": the number of all rows, "next": ...}`

- `"next"` is hisse ke baad ki pehli row ka index hai, taaki model baaki rows maang sake. Kuch na bacha ho to ye `None` hai.
- Poora reply limit mein aana chahiye: `size(reply) <= limit`. Function `size` diya hua hai. Ye reply ke JSON ke characters ginta hai, isliye rows ke aas paas ke naam, brackets aur numbers bhi gine jaate hain.
- Pehle texts chhote karo: row ka har text jisme **40 se zyada** characters hain, apne pehle 39 characters aur phir `…` (ek character) ban jaata hai. Jo rows tumhe di gayi hain unhe mat badlo.
- Phir `start` se kram mein jitni rows aa sakein utni lo, hamesha poori rows.
- Agar pehli row bhi nahi aati, to model atakna nahi chahiye: uski jagah `{"id": its id, "cut": True}` rakho, koi aur row mat lo, aur `"next"` hamesha ki tarah set karo.
