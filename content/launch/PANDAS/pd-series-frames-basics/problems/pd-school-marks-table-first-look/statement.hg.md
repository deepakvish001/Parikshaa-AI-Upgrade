School office tables CSV text ke roop mein bhejta hai. Table par kaam se pehle clerk ek nazar chahta hai: uska size, har column ki kism aur upar ki rows.

**Function `first_look(df, k)` likho.** Wo teen cheezein lautata hai:

1. pair `(rows, columns)`;
2. har column ke liye ek word ki list, left se right: whole numbers ke liye `int`, decimal numbers ke liye `float`, words ke liye `text`;
3. pehli `k` rows wala DataFrame. Agar table mein `k` se kam rows hain, to saari.

Table `df` pehle hi `read_csv` se padhi ja chuki hai. Program tumhare teeno jawab print karta hai, decimal values point ke baad do digits ke saath.
