Emergency waiting room ke liye class `Triage` likho; zyada severity matlab zyada serious, aur patient ki **queue mein jagah** add hone ke waqt se tay hoti hai.

- `void add(String id, int severity)`: naya patient wait karta hai.
- `void change(String id, int severity)`: severity badlo, jagah wahi. Wait na karne wala `id` ignore.
- `void leave(String id)`: patient ghar. Wait na karne wala `id` ignore.
- `String next()`: sabse serious patient; barabar mein pehle add hua.
- `String gentle(int s)`: severity **kam se kam** `s` walon mein **sabse kam** wala; barabar mein pehle add hua.

`next` aur `gentle` patient hata kar `id` dete hain, koi fit na ho to `"none"`.
