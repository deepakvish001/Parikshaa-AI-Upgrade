Cricket innings ki balls ek linked list hain. **Har innings ke liye print karo ki kitni balls par theek `x` runs bane, phir un balls ke number.** Ball 1 pehli ball hai. Kisi ball par `x` runs na hon to sirf `0` print karo.

List arrays me di hai: card `i` ek node hai jiski value `run[i]` aur agla node `next[i]` hai, aur `0`, `nullptr` / `null` ka kaam karta hai. Card `h` ball 1 hai, aur jis card ko wo point karta hai wo ball 2 hai, aage isi tarah. `findAll(run, next, h, x)` function likho (Python aur C me: `find_all`) jo `h` se list chale aur saare matching nodes ki positions lautaaye. Chaho to pehle asli nodes bana lo.

> **Note:** Card number sirf label hai: card `1`, ball `4` ho sakta hai. **Ball numbers** print karo, yaani list me positions, head se `1` se gin kar.
