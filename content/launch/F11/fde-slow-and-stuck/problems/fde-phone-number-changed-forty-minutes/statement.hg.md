Class `Suite` ko theek karo: wo shaadi ke card suite ke saare pieces banati hai, par use **ek hi drawing do baar kabhi nahi banwani**.

**Customer ne kya dekha.** "Mrs Iyer ek phone number badalti hain, aur machine poora suite phir se banati hai: chaalis minute. Phir unhe purana number wapas chahiye, aur chaalis minute aur." Tasveerein sahi hain. Suite mein monogram, invitation aur lifaafa jaise parts hain. Har part parivaar ke kuch shabdon se aur doosre parts se banta hai.

**Class `Suite(parts, draw)`**

- `parts` part ke naam se ek dict tak ka dict hai, jisme `kind` hai; `of`, kram se wo list ki part kis kis se banta hai: shabdon ya doosre parts ke naam; aur `ink`, `True` agar wo parivaar ki ink mein chhapta hai. Parts kisi bhi kram mein hain, aur kabhi gol chakkar nahi banate.
- `draw(kind, inputs, ink)` ek drawing banata hai aur piece lautata hai, ek text. `inputs` un shabdon aur pieces ki list hai jinke naam `of` mein hain, usi kram mein. `ink` parivaar ki ink hai, ya `None` us part ke liye jiska `ink` `False` hai. Piece **in teen par tika hai, aur kisi par nahi**.
- `pieces(words, ink)` ek baar shuru mein aur har badlaav ke baad ek baar bulaya jaata hai, hamesha **saare** shabdon aur abhi ki ink ke saath. Har part ke naam se uske piece tak ka dict **return karo**.

**Limit:** ek hi drawing yaani wahi kind, wahi inputs usi kram mein, aur wahi ink. Object ki poori zindagi mein wo ek hi baar banti hai. Ye lagta hai

1. wapas liye gaye badlaav par;
2. un do parts par jo ek hi drawing hain;
3. us part par jo kai doosron ko chahiye;
4. us par jo aise part se banta hai jo naye sire se bana par pehle jaisa dikhta hai.

Aas paas ka program drawing machine banta hai aur dobara bani drawings ko ginta hai.
