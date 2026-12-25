Mess ek `book` object rakhta hai. Iski keys roll numbers hain. Student ka record `{ mess: { coupons: 5 } }` jaisa ho sakta hai, par iske hisse gayab bhi ho sakte hain:

- roll number book mein ho hi na,
- record mein `mess` na ho (student wahan nahi khaata),
- `mess` mein `coupons` na ho (kabhi diye hi nahi gaye).

**`couponsLeft(book, roll)` likho.** Ye us student ke coupons ki ginti return karta hai. Koi bhi hissa gayab ho to string `"no record"` return karta hai. `0` coupons wale student ka record hai, isliye answer `0` hai.

Function ke aas paas ka program book banata hai aur tumhare answers print karta hai.
