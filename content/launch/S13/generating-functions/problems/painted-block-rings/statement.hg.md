**`1` se `n` tak har length `i` ke liye painted rings ki ginti batao, modulo `998244353`.**

Length `l` ka block ek line me `l` jagah gherta hai, aur har length ke blocks kuch **kinds** me aate hain. Kinds nahi diye gaye. Sirf `T_i` milta hai: length `i` ki alag **chains** ki ginti, modulo `998244353`. Chain kul length `i` wali blocks ki line hai; kinds ki line alag ho to chain alag. Kind dobara lag sakti hai.

Length `i` ki ring me jagah `1` se `i` tak clockwise hain, aur `i` ke baad `1` aati hai.

- Blocks har jagah ko theek ek baar gherte hain. Block jagah `i` se `1` me ja sakta hai. Blocks palte nahi jaate.
- Har block ko `k` paints me se ek milta hai. Chhoone wale blocks ke paint alag hone chahiye.
- Ek block wali ring allowed nahi, kyunki block khud ko chhoota hai. Do blocks ki ring me dono chhoote hain.

Rings alag hain agar kisi jagah kind ya paint alag ho, ya block alag jagah se shuru ho. Rotations alag gine jaate hain. `T_i` se jawab hamesha tay hota hai.

`countRings(n, k, chains)` likho (Python aur C me: `count_rings`) jo ye `n` numbers lautaye; `chains[i]` hi `T_i` hai, aur `chains[0]` `1` hai (khaali chain).
