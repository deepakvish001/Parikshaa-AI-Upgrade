Ek library register mein members hain. Har member ka naam aur li hui books ke titles ki list hai. Members judte, books lete, lautate, saari books dost ko dete aur chale jaate hain.

**Register likho.** `struct Member { char *name; char **book; int n; int cap; }` aur `struct Register { struct Member *m; int count; int cap; }`. Member ids judne ke order mein 0, 1, 2, ... hain.

- `void reg_join(struct Register *r, const char *name)` bina books ka member jodta hai.
- `void reg_borrow(struct Register *r, int id, const char *title)` `title` ki copy list ke end mein jodta hai.
- `void reg_return(struct Register *r, int id, int i)` book `i` free karta hai; aakhri book jagah `i` par aa jaati hai.
- `void reg_transfer(struct Register *r, int from, int to)` `from` ki saari books `to` ko deta hai. **Lambi list pehle aati hai aur chhoti uske baad judti hai; barabar ho to `to` ki books pehle.** `from` ke paas koi book nahi rehti.
- `void reg_leave(struct Register *r, int id)` member ka naam aur books free karta hai; `name` `NULL` ho jaata hai. Ye id dobara use nahi hoti.
- `void reg_free(struct Register *r)` sab free karta hai.

`main` sirf wahi members deta hai jo gaye nahi, sahi `i`, aur `from != to`. Har string ki copy rakho. `xmalloc`, `xcalloc`, `xrealloc`, `xfree` use karo. Bina books wali list block rakhe ya na rakhe, dono theek. `main` list aur table ke blocks ghata kar print karta hai ki tumne kitne string blocks pakde hain.
