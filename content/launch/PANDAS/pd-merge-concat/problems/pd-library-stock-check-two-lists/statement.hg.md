Kitaabon ki copies ki do lists compare karo aur har kitaab par status lagao.

**Function `stock_check(register, shelf)` likho.** `register` batata hai kitni copies honi chahiye, `shelf` batata hai kitni gini gayi. Dono frames me columns `book_id`, `copies` hain, aur ek frame ke andar koi `book_id` repeat nahi hota. List me `0` copies bhi likhi ho sakti hain.

**Ek DataFrame return karo** jisme columns `book_id`, `status`, `register`, `shelf` hain, har us `book_id` ki ek row jo **kisi bhi** list me hai, `book_id` ke hisaab se chhote se bade tak sorted. `register` aur `shelf` har list ki copies hain, kitaab us list me na ho to `0`, dono integer columns. `status` ye hai:
- `MISSING` agar kitaab sirf register me hai,
- `EXTRA` agar sirf shelf list me hai,
- `OK` agar dono me hai aur copies barabar hain,
- `DIFF` agar dono me hai aur copies alag hain.

Program pehle rows ki ginti print karta hai, phir har row `book_id status register shelf`.
