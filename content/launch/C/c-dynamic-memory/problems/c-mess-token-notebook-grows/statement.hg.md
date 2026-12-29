**Likho** `void add_token(Book *b, int token, int first)`. Ye token number ek aisi list mein jodta hai jo bharne par apni jagah double karti hai.

Type hai `typedef struct { int *data; int size; int cap; } Book;` aur khaali book `{NULL, 0, 0}` hai.

Jab `size` aur `cap` barabar hon, to badhao: `cap` `0` ho to naya `cap` `first` hai, warna purane `cap` ka double. Purane saare token bache rehte hain. Phir token rakho.

`resize(p, bytes)` se badhao, jo `realloc` jaisa chalta hai aur `p = NULL` ke saath bhi call ho sakta hai. Wo apni calls aur tumhare blocks ginta hai. Use **sirf list bharne par** call karo. Free program karta hai.
