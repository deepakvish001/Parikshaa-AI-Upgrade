`Book` par teen functions likho, har ek **utni hi copy kare jitni uske kaam ko chahiye**.

`Book` likhi hui hai: public members `int pages` aur `int torn`, aur static counter `Book::copies` jo `Book` ki har copy par badhta hai.

- `void repair(..., int k)`: asli book ke `k` tak phate pages theek karo. `torn` `k` ghate, par 0 se neeche nahi.
- `int trial(..., int k)`: `k` pages theek karne par kitne phate bachenge, **asli book badle bina**. Apni copy par kaam karo, yaani theek ek copy.
- `bool worse(...)`: batao pehli book mein doosri se zyada phate pages hain ya nahi. Kuch mat badlo, copy mat banao.

Parameter types khud chuno; starter wale sirf placeholders hain. Program `repair(book, k)`, `trial(book, k)` aur `worse(a, b)` call karke har ek ke baad answer aur `Book::copies` print karta hai.
