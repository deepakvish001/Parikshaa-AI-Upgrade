**Class `Ward` likho**, jo patients ko haalat ki gambhirta se bulaye:

**Class `Ward` likho**:
- `void admit(int id, int level)`: patient aata hai. `id` pehle se wait kar raha ho to ignore karo.
- `void change(int id, int level)`: naya level set karo. `id` wait nahi kar raha ho to ignore karo.
- `void leave(int id)`: patient ghar chala jaata hai. `id` wait nahi kar raha ho to ignore karo.
- `int next()`: jise dekhna hai use hata kar return karo, koi na ho to `-1`.
- `int waiting()`: kitne wait kar rahe hain.

`next` **sabse ooncha level** chunta hai. Barabar levels mein wo jiska level **sabse pehle** set hua tha. `admit` aur maana gaya `change` dono level set karte hain, same number par change bhi. Ja chuka ya dekha ja chuka patient dobara admit ho sakta hai.

Padhne aur print karne wala program likha hua hai.
