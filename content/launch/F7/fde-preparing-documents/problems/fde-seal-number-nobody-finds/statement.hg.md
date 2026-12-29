Ek pump company ke sabse purane service manuals sirf kaagaz par hain. Unhe scan kiya gaya, aur ek program ne text padha. Wo un nishaanon ko mila deta hai jo ek jaise dikhte hain: seal `TR-2051` ban gaya `TR-2O51`, letter O ke saath. Mechanics wo number search karte hain jo seal par khuda hai, aur kuch nahi milta. Company ke paas apne saare part codes ki saaf list hai.

Ye nishaan ek jaise dikhte hain, group ke hisaab se: `0 O Q` · `1 I l` · `5 S` · `8 B` · `2 Z`.

**`read_codes(text, codes)` likho.** `text` scan ki ek line hai: words, beech mein ek ek space. `codes` part codes ki list hai. Har word ko dono siron ke `.,;:()` nishaanon ke bina dekho:

- Agar wo list ka code hai, to sahi hai. Use chhod do.
- Warna wo codes dhoondho jo ye ho sakta tha: utni hi lambai ke codes jinme har jagah dono nishaan barabar hon ya ek jaise dikhte hon.
  - **Theek ek** aisa code: uski jagah ye code likho. Siron ke nishaan rehte hain.
  - **Do ya zyada**: andaaza mat lagao. Word ko chhod do, koi insaan kaagaz dekhega.
  - **Koi nahi**: chhod do. Ye aam word hai, ya aisa code jo hum nahi jaante.

Ek dict lautao jisme `text` hai, yaani line jisme codes theek kiye gaye hain, aur `ask`, yaani `[word, codes]` ki list un words ke liye jinme do ya zyada codes baithte hain: word bina siron ke nishaanon ke, aur codes sorted kram mein. Aisa har word `ask` mein ek baar hai, line mein apni pehli jagah ke kram se.
