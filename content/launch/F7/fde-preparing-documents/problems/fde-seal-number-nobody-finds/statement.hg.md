Scan karne wale program ne jo part codes galat padhe, unhe asli codes ki list se theek karo.

Ek pump company ke purane kaagaz ke manuals scan hue, aur seal `TR-2051` ban gaya `TR-2O51`, letter O ke saath. Mechanics seal wala number search karte hain aur kuch nahi milta.

Ye nishaan ek jaise dikhte hain, group ke hisaab se: `0 O Q` · `1 I l` · `5 S` · `8 B` · `2 Z`.

**`read_codes(text, codes)` likho.** `text` scan ki ek line hai: words, beech mein ek ek space. `codes` part codes ki list hai. Har word ko dono siron ke `.,;:()` nishaanon ke bina dekho. Agar wo list mein hai, to chhod do. Warna utni hi lambai ke codes dhoondho jinme har jagah dono nishaan barabar hon ya ek jaise dikhte hon:

- **Theek ek**: uski jagah ye code likho. Siron ke nishaan rehte hain.
- **Do ya zyada**: andaaza mat lagao. Word ko chhod do aur kisi insaan se poocho.
- **Koi nahi**: word ko chhod do.

**Ek dict return karo** jisme

- `text`: line jisme codes theek kiye gaye hain;
- `ask`: `[word, codes]` ki list un words ke liye jinme do ya zyada codes baithte hain: word bina siron ke nishaanon ke, aur codes sorted. Aisa har word ek baar hai, line mein apni pehli jagah ke kram se.
