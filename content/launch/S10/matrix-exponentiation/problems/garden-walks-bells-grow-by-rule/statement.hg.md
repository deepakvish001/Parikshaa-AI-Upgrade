Ek mandir ke garden me `m` plots hain, number `1` se `m`. Ghanti ke `s` kinds hain, naam `A`, `B`, `C`, ... Har kind ke apne one-way raaste hain. Jab ghanti bajti hai, to visitor ko current plot se us kind ka theek ek raasta lena **hi padta hai**. Raasta usi plot par wapas bhi aa sakta hai.

Pujari ghantiyon ka kram ek growth rule se likhta hai. Har kind ka ek chhota word hai. Wo sirf ek letter `A` se shuru karta hai. Ek round me wo **har letter ko ek saath** us letter ke word se badal deta hai. Wo jitne chahe utne rounds karta hai. `A` ka word `A` se shuru hota hai, isliye har naya round sirf aakhir me letters jodta hai. Isse ghantiyon ka ek kabhi na khatam hone wala kram banta hai.

Jaise, words `A → AB` aur `B → BA` ho to rounds dete hain `A`, `AB`, `ABBA`, `ABBABAAB`, aur aage.

**Har query `(L, v)` ke liye un alag walks ko gino jo plot `1` se shuru hon, pehli `L` ghantiyon par chalein aur plot `v` par khatam hon.** Do walks alag hain agar kisi ghanti par unka raasta alag hai. Har ginti modulo `10^9 + 7` do. Aisa koi walk na ho to ginti `0` hai.

Function `bellWalks(words, gates, queries)` likho (Python me: `bell_walks`). `words[k]` kind `k` ka word hai, `gates[k][i][j]` `1` hai agar kind `k` me plot `i + 1` se plot `j + 1` ka raasta hai, aur har query ek pair `(L, v)` hai. Ye har query ke liye ek ginti lautata hai.
