Mahine mein ek baar ek customs broker ko nabbe page ka ek invoice milta hai jisme hazaaron entries hain. Model use ek baar mein nahi padh sakta. Pehle version ne use barabar lambe tukdon mein kaata. Kaat par padi entries do baar, aadhi aadhi aayi. Phir kisi ne jo bhi ek jaisa dikha use hata diya, aur ek hi lamp ke chaalees dabbe ek ban gaye.

**`read_long(model, lines, size)` likho.** `lines` poore document ka text hai. `model.read(start, count)` ek call hai: model line `start` se shuru karke `count` lines padhta hai (0 se gin kar; ye end ke aage bhi ja sakta hai). Wo is part mein dikhi entries upar se neeche lautata hai, har ek `{"first", "last", "goods", "pieces"}`. **`first` aur `last` part ke andar ke line numbers hain.** Entry ek ya zyada lines leti hai, aur entries ke beech aur andar ki lines mein doosri cheezein bhi ho sakti hain, jaise page numbers.

Model ko apne part ke bahar ka kuch pata nahi. Jo entry part ke **end par kat gayi** wo chhoti ho kar aati hai, aur jawab mein kahin likha nahi hota. Part kisi entry ke beech se shuru ho to model bache hue hisse ki jhoothi entry bana deta hai.

Isliye aise padho:

1. Pehla part line 0 se shuru hota hai aur usme `size` lines hain.
2. Part document ke end tak pahunche (`start + count` lines ki ginti ke barabar ya zyada ho) to uski saari entries poori hain. Kaam khatam.
3. Warna part ki **aakhri** entry kati ho sakti hai. Baaki rakho, aakhri ko chhodo, aur agla part uski pehli line se shuru karo.
4. Par agar ye aakhri entry part ki bilkul pehli line se shuru hoti hai, to part uske liye chhota hai. Usi start se dobara padho, is baar se **dugni** lines ke saath.
5. Part mein koi entry hi na ho to agla part theek uske baad shuru hota hai.

Kadam 4 ko chhod kar har part mein phir `size` lines hoti hain. Saari entries ki list upar se neeche return karo, har ek ek baar, jisme `first` aur `last` **poore document** ke line numbers hon.
