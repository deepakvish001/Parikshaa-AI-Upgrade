Ek college library mein sawaalon ka helper hai. Page mein search karne se pehle page ko chhote tukdon mein kaatna padta hai. Page pehle se **token ids** ki ek line hai (whole numbers jo words ki jagah hain).

Har tukda `size` tokens ki ek window hai. Ek ke baad ek aane wale do tukde `overlap` tokens share karte hain, taaki border par pada sentence kho na jaaye:

- pehli window jagah 0 se shuru hoti hai, aur har agli window pichhli se `size - overlap` jagah aage shuru hoti hai;
- jaise hi koi window page ke aakhri token tak pahunchti hai, **uske baad koi window nahi kaati jaati**. Isliye koi tukda poora doosre ke andar nahi hota;
- aakhri window mein `size` se kam tokens ho sakte hain. Use rakha jaata hai, aur uski khaali jagah `-1` se bhari jaati hai.

**`cut_page(tokens, size, overlap)` likho.** `tokens` 1-D integer array hai. Do integer arrays return karo: `starts`, har window ki pehli jagah, shape `(m,)`, aur `table`, saari windows, shape `(m, size)`. Jis page mein koi token nahi, uski `m = 0` windows hain. `tokens` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
