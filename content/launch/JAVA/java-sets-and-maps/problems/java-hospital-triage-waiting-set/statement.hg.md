Hospital ke emergency room mein har waiting patient ka ek severity number hai: bada matlab zyada serious. Do doctors patients ko bulaate hain. Patient ki **line mein jagah** usse tay hoti hai ki wo kab add hua.

**Class `Triage` likho** jisme ye methods hon:

- `void add(String id, int severity)`: naya patient wait karna shuru karta hai.
- `void change(String id, int severity)`: severity badalti hai. Patient line mein apni purani jagah rakhta hai. Jo `id` wait nahi kar raha use ignore karo.
- `void leave(String id)`: patient ghar chala jaata hai. Jo `id` wait nahi kar raha use ignore karo.
- `String next()`: senior doctor sabse serious patient ko bulaata hai; barabar mein jo pehle add hua.
- `String gentle(int s)`: junior doctor un patients mein se, jinki severity **kam se kam** `s` hai, **sabse kam** severity wale ko bulaata hai; barabar mein jo pehle add hua.

`next` aur `gentle` patient ko hata kar uska `id` return karte hain, ya koi fit na ho to `"none"`.
