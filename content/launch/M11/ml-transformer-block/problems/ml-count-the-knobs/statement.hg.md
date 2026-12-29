Transformer ke **parameters** hissa dar hissa gino (parameter ek number hai jise training badal sakti hai).

Model text token dar token likhta hai (token yaani word ya uska tukda). Har token `d` numbers ki list hai. Uske hisse:

1. **words**: `vocab` tokens me se har ek ke `d` numbers ki ek row wali table.
2. **places**: `ctx` positions me se har ek ke `d` numbers ki row wali table.
3. **attention**, har layer me: `(d, d)` shape ki chaar matrices, queries, keys, values aur ant wale mix ke liye. `heads` sirf `d` numbers ko barabar tukdon me kaat te hain.
4. **feed-forward**, har layer me: ek matrix `(d, hidden)` aur ek `(hidden, d)`.
5. **norms**: har layer me 2, aur aakhri layer ke baad 1 aur. Norm me `d` numbers ka gain aur `d` numbers ka shift hai.
6. **output**: `(d, vocab)` matrix jo har token ko score deti hai. Isme kabhi bias nahi.

Do switches ginti badalte hain:

- `bias = 1`: hisse 3 aur 4 ki har matrix ka **bias** bhi hai, har **output** column ka ek number, aur norms ka shift hai. `bias = 0`: koi bias nahi, aur kisi norm me shift nahi.
- `tied = 1`: output hisse 1 ki table dobara use karta hai, to hissa 6 0 jodta hai. `tied = 0`: uski apni matrix hai.

**`count_knobs(vocab, ctx, d, layers, heads, hidden, bias, tied)` likho.** Saare arguments Python whole numbers hain. Saat whole numbers ki list return karo: words, places, attention, feed-forward, norms, output, aur total. Attention, feed-forward aur norms **saari** layers par ginte hain. Har digit sahi hona chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
