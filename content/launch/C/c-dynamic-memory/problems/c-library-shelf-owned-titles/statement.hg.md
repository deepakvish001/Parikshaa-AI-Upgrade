Ek librarian books ke titles ki shelf list aur uska ek backup rakhti hai. Shelf badalne se backup kabhi nahi badalna chahiye.

**`struct Shelf { char **t; int n; int cap; }` ke functions likho.** Har title ek alag block hai jiski maalik shelf hai. Jo buffer milta hai use `main` dobara use karta hai, isliye copy rakho.

- `void shelf_add(struct Shelf *s, const char *title)` end mein jodta hai.
- `void shelf_rename(struct Shelf *s, int i, const char *title)` title `i` badalta hai.
- `void shelf_remove(struct Shelf *s, int i)` title `i` hataata hai; aakhri title jagah `i` par aa jaata hai.
- `void shelf_copy(struct Shelf *to, const struct Shelf *from)` `to` ko `from` ki alag copy banata hai. `to` mein jo pehle tha wo free hota hai.
- `void shelf_free(struct Shelf *s)` sab free karke shelf khali chhodta hai.

`main` sirf sahi `i` (0 se) deta hai. `xmalloc`, `xcalloc`, `xrealloc`, `xfree` use karo: ye pakde blocks ginte hain. Pointer list `t` ek block hai (ya `NULL`); `main` use ghata kar print karta hai ki tumne kitne title blocks pakde hain.
