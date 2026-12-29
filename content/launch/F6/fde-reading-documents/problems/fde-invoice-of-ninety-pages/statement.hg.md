Aise document ki saari entries padho jo ek model call ke liye bahut lamba hai: hisson mein, par har entry poori aur ek hi baar.

Customs broker ke invoice mein nabbe page hain. Barabar tukdon mein kaatne par kaat wali entries aadhi aadhi aayi. Do entries ek jaisi dikhein tab bhi do hi hain.

**`read_long(model, lines, size)` likho.** `lines` poore document ka text hai.

`model.read(start, count)` ek call hai. Model line `start` se `count` lines padhta hai, ginti 0 se; ye end ke aage bhi ja sakta hai. Wo is part ki entries upar se neeche deta hai, har ek `{"first", "last", "goods", "pieces"}`. **`first` aur `last` part ke andar ke line numbers hain.**

- Entry ek ya zyada lines leti hai. Entries ke beech aur andar doosri lines bhi ho sakti hain, jaise page numbers.
- Part ke **end par kati** entry chhoti ho kar aati hai, aur ye kahin likha nahi hota.
- Part kisi entry ke andar se shuru ho to model bache hue hisse ki jhoothi entry bana deta hai.

Isliye aise padho:

1. Pehla part line 0 se shuru hota hai aur usme `size` lines hain.
2. Part document ke end tak pahunche (`start + count` lines ki ginti ke barabar ya zyada ho) to uski saari entries poori hain. Kaam khatam.
3. Warna **aakhri** ko chhod kar saari entries rakho, aur agla part aakhri entry ki pehli line se shuru karo.
4. Par agar ye aakhri entry part ki bilkul pehli line se shuru hoti hai, to usi start se dobara padho, is baar se **dugni** lines ke saath.
5. Part mein koi entry hi na ho to agla part theek uske baad shuru hota hai.

Kadam 4 ko chhod kar har part mein phir `size` lines hoti hain.

Saari entries ki list upar se neeche **return karo**, har ek ek baar, jisme `first` aur `last` **poore document** ke line numbers hon.
