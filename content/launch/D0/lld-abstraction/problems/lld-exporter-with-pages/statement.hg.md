**Abstract class `Exporter` aur uske do bachche `CsvExporter` aur `TextExporter` likho**, jo rows ko text ke pages mein badalte hain.

`Row` class di hui hai, jisme `name` aur `amount` fields hain. `Exporter(perPage)` mein paanch methods hain:

- `header(page)`, `row(number, name, amount)` aur `footer(count, sum)` mein har ek, ek line deta hai. Ye abstract hain.
- `keeps(name, amount)` batata hai ki row export hogi ya nahi. Ye true deta hai, jab tak koi bachcha ise na badle.
- `exportRows(rows)` lines ki list deta hai. Ye ek hi baar, yahan likha jaata hai, aur aise chalta hai:
  - Jin rows ko `keeps` mana kare wo chhoot jaati hain aur kahin gini nahi jaati. Baaki apne kram mein rehti hain.
  - Ek page mein header, zyada se zyada `perPage` rows, aur footer hai. Aakhri ko chhodkar pages bhare hote hain. Ant mein khaali page nahi hota; par export karne ko koi row na ho to **ek page** hai, sirf header aur footer.
  - `page` ki ginti `1` se hai. **`number` `1` se shuru hota hai aur pages ke paar chalta rehta hai.** `count` aur `sum` **isi page** ki rows aur amounts hain.
  - Har export naye sire se shuru hota hai, aur rows ki list nahi badalti.

Bachche:

- `CsvExporter(perPage)`: header `name,amount`, row `chai,40`, footer `#2,60` (count, sum).
- `TextExporter(perPage, least)`: header `Page 1`, row `1. chai 40`, footer `2 rows, 60 rupees` (`1 rows` bhi). Ye sirf wo rows rakhta hai jinka amount kam se kam `least` hai.

Tumhari classes ke aas paas ke program ka apna ek bachcha hai, `TagExporter`. Python mein method ka naam `export_rows` hai, aur Python aur JavaScript mein bachcha `Exporter` ke constructor ko `perPage` ke saath call karta hai.
