Ek letter sorting office mein address ke words rubber stamps ke ek dabbe se chhapte hain. Har stamp par kuch letters hain. Stamps do tarah ke hain:

- `post` jaisa stamp sirf word ke **shuru** mein lag sakta hai;
- `##er` jaisa stamp sirf word ke **andar** lag sakta hai, kisi doosre stamp ke baad. `##` continuation mark hai: matlab "main pichhle stamp se aage chal raha hoon", aur ye chhapta nahi.

`stamps` mein `v` alag-alag stamps hain, aur `stamps[k]` ki id `k` hai. Clerk har word ko baayein se daayein chhapti hai. Har jagah wo sahi tarah ka **sabse lamba** stamp leti hai jiske letters word mein aage aate hain. Lagaya hua stamp wo kabhi wapas nahi badalti.

Agar kisi jagah koi stamp fit na ho, to **poora word** chhod diya jaata hai: uski ek hi id hoti hai, unknown id `v`, aur uske liye pehle lage stamps nahi gine jaate. Jis word mein `limit` se **zyada** letters hain, use try hi nahi karte; use bhi sirf `v` milta hai.

Jaise, stamps `po`, `post`, `##er`, `##e` ke saath word `poster` banta hai `post` aur `##er`. Word `posts` aakhri letter par atak jaata hai, isliye wo sirf unknown id 4 hai.

**`stamp_words(words, stamps, limit)` likho.** Ek list return karo jisme har word ke liye ids ki ek list ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
