Har word ko WordPiece se tokenize karo: baayein se daayein, hamesha sabse lamba piece (**stamp**) lo jo fit ho.

Do tarah ke stamps hain:

- `post` jaisa stamp sirf word ki **shuruaat** me lag sakta hai;
- `##er` jaisa stamp sirf word ke **andar**, kisi stamp ke baad, lag sakta hai. `##` continuation mark hai: matlab "main pichhle stamp se aage hoon", aur print nahi hota.

`stamps` `v` alag stamps ki list hai, aur `stamps[k]` ki id `k` hai. Har jagah sahi tarah ka **sabse lamba** stamp lo jiske letters word me aage aate hain. Use ho chuke stamp ko badalne wapas mat jao.

Kisi jagah koi stamp fit na ho to **poora word** chhod do: uski id sirf unknown id `v` hai, aur uske liye lage stamps nahi ginte. `limit` se **zyada** letters wale word ko try hi nahi karte; use bhi sirf `v` milta hai.

Jaise stamps `po`, `post`, `##er`, `##e` ke saath word `poster`, `post` aur `##er` hai. Word `posts` aakhri letter par atak jaata hai, isliye sirf unknown id 4.

**`stamp_words(words, stamps, limit)` likho.** Har word ki ids ki list wali list return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
