Ek mess meal token numbers ek notebook mein likhta hai. Kitne aayenge kisi ko nahi pata. Notebook bhar jaaye to manager **double jagah** wali nayi notebook leta hai aur purane saare token rakhta hai. Sabse pehli notebook mein `first` jagah hoti hai.

Type hai `typedef struct { int *data; int size; int cap; } Book;` aur khaali book `{NULL, 0, 0}` hai.

**Likho** `void add_token(Book *b, int token, int first)`. Jab `size` aur `cap` barabar hon, to badhao: `cap` `0` ho to naya `cap` `first` hai, warna purane `cap` ka double. Phir token rakho.

`resize(p, bytes)` se badhao, jo `realloc` jaisa chalta hai aur `p = NULL` ke saath bhi call ho sakta hai. Wo apni calls aur tumhare blocks ginta hai. Use **sirf notebook bharne par** call karo. Raat ko free program karta hai.
