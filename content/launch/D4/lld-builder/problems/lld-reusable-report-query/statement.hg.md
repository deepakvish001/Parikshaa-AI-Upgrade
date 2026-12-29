**`ReportQuery` aur `QueryBuilder` classes likho**: ek builder kai reports banata hai, aur bani hui report phir kabhi nahi badalti.

`QueryBuilder(table)` ke ye methods hain. `build()` ko chhod kar sab wahi builder return karte hain, aur kisi bhi kram mein aate hain:

- `column(name)` ek column chunta hai. Jo pehle se chuna hai wo dobara nahi judta.
- `where(column, value)` ek shart jodta hai. Wahi shart do baar ho sakti hai.
- `orderBy(column)` aur `limit(count)`: aakhri call chalti hai.
- `build()` is pal ke hisson ke saath naya `ReportQuery` return karta hai. Builder apne hisse rakhta hai aur aage chal sakta hai. Bina order ke limit se koi bhi rows aa sakti hain, isliye `build()` use mana karta hai: Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument`, JavaScript mein `Error`.

`ReportQuery` ko `build()` banata hai, isliye uska constructor tumhari marzi ka hai:

- `text()` query return karta hai, jaise `select name, marks from exam where city = pune and year = 2025 order by marks limit 5`. Bina columns ke `select *` aata hai. Jo hissa nahi diya gaya wo chhod diya jaata hai.
- `columns()` chune hue columns ki list return karta hai. Caller us list ko badal sakta hai; report ko pata nahi chalna chahiye.
- `toBuilder()` naya builder return karta hai jisme is report ke saare hisse hain. Us par kaam karne se na report badalti hai, na koi aur builder.

Python mein naam `order_by` aur `to_builder` hain.
