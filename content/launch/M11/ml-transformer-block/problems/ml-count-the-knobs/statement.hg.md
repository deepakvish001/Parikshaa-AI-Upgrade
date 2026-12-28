"Is model mein 124 million parameters hain." **Parameter** wo ek number hai jise training ghuma sakti hai, jaise koi knob. Ye ginti khud nikaalo, hissa dar hissa.

Model token dar token text likhta hai (token yaani shabd ya uska tukda). Har token `d` numbers ki list hai. Model ke hisse ye hain:

1. **words**: ek table, `vocab` tokens mein se har ek ke liye `d` numbers ki ek row.
2. **places**: ek table, `ctx` positions mein se har ek ke liye `d` numbers ki ek row.
3. **attention**, har layer mein: shape `(d, d)` ke chaar matrices, queries, keys, values aur ant ke mix ke liye. `heads` sirf `d` numbers ko barabar tukdon mein kaatte hain.
4. **feed-forward**, har layer mein: ek matrix `(d, hidden)` aur ek matrix `(hidden, d)`.
5. **norms**: har layer mein 2, aur aakhri layer ke baad 1 aur. Ek norm mein `d` numbers ka gain aur `d` numbers ka shift hota hai.
6. **output**: ek matrix `(d, vocab)` jo har token ko score deta hai. Isme bias kabhi nahi hota.

Do switch ginti badalte hain:

- `bias = 1`: hisse 3 aur 4 ke har matrix ke saath **bias** bhi hai, uske har **output** column ke liye ek number, aur norms mein shift hota hai. `bias = 0`: koi bias nahi, aur kisi norm mein shift nahi.
- `tied = 1`: output hisse 1 ki table dobara use karta hai, isliye hissa 6 mein 0 judta hai. `tied = 0`: uska apna matrix hai.

**`count_knobs(vocab, ctx, d, layers, heads, hidden, bias, tied)` likho.** Saare arguments Python ke whole numbers hain. Saat whole numbers ki list return karo: words, places, attention, feed-forward, norms, output, aur total. Attention, feed-forward aur norms **saari** layers par gine jaate hain. Har digit sahi hona chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
