**Token ids** (words ki jagah whole numbers) ki 1-D array ko `size` tokens wali overlapping windows mein kaato.

**`cut_page(tokens, size, overlap)` likho.** Paas-paas ki do windows mein `overlap` tokens common hote hain.

- Pehli window jagah 0, se shuru hoti hai, aur har agli window pichhli se `size - overlap` jagah baad.
- Jaise hi koi window aakhri token tak pahunche, **aur window nahi katti**. Isliye koi window kisi doosri ke poori andar nahi hoti.
- Aakhri window mein `size` se kam tokens ho sakte hain. Use rakho aur khaali jagah `-1` se bharo.

**Do integer arrays return karo**: `starts`, har window ki pehli jagah, shape `(m,)`, aur `table`, windows, shape `(m, size)`. Tokens na hon to `m = 0`. `tokens` ko mat badalna.
