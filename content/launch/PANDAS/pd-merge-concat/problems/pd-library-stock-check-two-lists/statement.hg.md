Saal mein ek baar library apni kitaabein ginti hai. Register batata hai ki har kitaab ki kitni copies honi chahiye. Volunteers apni list laate hain ki unhone shelves par kya gina. Koi kitaab ek list mein ho sakti hai aur doosri mein nahi, aur list mein `0` copies bhi likhi ho sakti hain.

**Function `stock_check(register, shelf)` likho.** Dono frames mein columns `book_id`, `copies` hain, aur ek frame ke andar koi `book_id` repeat nahi hota.

Ek DataFrame return karo jisme columns `book_id`, `status`, `register`, `shelf` hain, har us `book_id` ki ek row jo **kisi bhi** list mein hai, `book_id` ke hisaab se chhote se bade tak sorted. `register` aur `shelf` har list ki copies hain, kitaab us list mein na ho to `0`, dono integer columns. `status` ye hai:
- `MISSING` agar kitaab sirf register mein hai,
- `EXTRA` agar sirf shelf list mein hai,
- `OK` agar dono mein hai aur copies barabar hain,
- `DIFF` agar dono mein hai aur copies alag hain.

Program pehle rows ki ginti print karta hai, phir har row `book_id status register shelf`.
