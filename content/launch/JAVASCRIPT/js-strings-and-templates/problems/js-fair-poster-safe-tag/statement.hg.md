Mela committee apne web posters template literals se banati hai. Stall wale apne naam khud type karte hain, isliye unka `<` ya `&` page ko badal nahi paana chahiye.

**Tag function `safe` likho, jo ``safe`...${value}...` `` ki tarah use hota hai aur bani hui string return karta hai.**

- Template ke literal hisse **bilkul** waise hi rehte hain.
- Har value text banti hai aur escape hoti hai: `&` se `&amp;`, `<` se `&lt;`, `>` se `&gt;`, `"` se `&quot;`, `'` se `&#39;`.
- Value string ya number ho sakti hai.
- Value strings ka array bhi ho sakti hai: har item escape karo aur unhe `, ` (comma aur space) se jodo. Khaali array se khaali text banta hai.

Program `safe` ko in paanch templates ke saath bulata hai aur result print karta hai:

| kind | template |
|---|---|
| 1 | ``safe`<h1>${a}</h1>` `` |
| 2 | ``safe`<p title="${a}">${b} - Rs ${price}</p>` `` |
| 3 | ``safe`<ul><li>${items}</li></ul>` `` |
| 4 | ``safe`${a}${b}` `` |
| 5 | ``safe`<b>open & free</b>` `` |
