Har query `(L, v)` ke liye plot `1` se plot `v` tak ki wo walks gino jo khud badhne wale word ke pehle `L` letters follow karein.

`m` plots hain, `1` se `m`, aur `s` ghanti kismein `A`, `B`, `C`, ... Har kism ke apne one-way paths. Har ghanti par us kism ka ek path **lena hi padta hai**; wo usi plot par laut sakta hai.

Ghantiyon ka kram niyam se badhta hai. Har kism ka ek chhota word hai. `A` se shuru karo. Ek round me **har letter ko ek saath** uske word se badlo, aur jitni baar chaaho dohraao. `A` ka word `A` se shuru hota hai, to rounds sirf ant me letters jodte hain. `A → AB` aur `B → BA` se: `A`, `AB`, `ABBA`, `ABBABAAB`, aur aise aage.

**Alag walks gino,** modulo `10^9 + 7`. Do walks alag hain agar kisi ghanti par alag path lein. Koi na ho to ginti `0`.

Function `bellWalks(words, gates, queries)` likho (Python me: `bell_walks`). `words[k]` kism `k` ka word hai, `gates[k][i][j]` `1` hai agar kism `k` ka path plot `i + 1` se plot `j + 1` tak hai, aur har query pair `(L, v)` hai. Har query ki ek ginti lautao.
