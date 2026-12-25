Ek cricket team ke paas name cards ke do dher hain: bench aur pitch side. Har dher ek stack hai: upar se jodte aur nikalte ho.

**`struct Pile { char **c; int n; int cap; }` ke functions likho.**

- `void push_name(struct Pile *p, const char *name)` `name` ki copy upar rakhta hai.
- `int move_top(struct Pile *from, struct Pile *to)` upar wala card `to` mein le jaata hai. **Naam copy nahi hona chahiye:** wahi block maalik badalta hai. `from` khali ho to 0, warna 1.
- `int drop_top(struct Pile *p)` upar wala card hata kar free karta hai; dher khali ho to 0, warna 1.
- `void swap_piles(struct Pile *a, struct Pile *b)` dono poore dher aapas mein badalta hai.
- `void pile_free(struct Pile *p)` sab free karta hai.

`xmalloc`, `xcalloc`, `xrealloc`, `xfree` use karo. Har dher ki pointer list ek block hai (ya `NULL`). `main` move ke baad check karta hai ki `to` ka upar wala card wahi block hai, aur print karta hai ki tumne kitne name blocks pakde hain.
