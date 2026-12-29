Table ka size, har column ka type aur upar ki rows batao.

**Function `first_look(df, k)` likho.** **Wo teen cheezein return karta hai:**

1. pair `(rows, columns)`;
2. har column ke liye ek word ki list, left se right: whole numbers ke liye `int`, decimal numbers ke liye `float`, words ke liye `text`;
3. pehli `k` rows wala DataFrame. Agar table me `k` se kam rows hain, to saari.

Table `df` pehle hi `read_csv` se padhi ja chuki hai. Program tumhare teeno jawab print karta hai, decimal values point ke baad do digits ke saath.
