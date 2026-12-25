Chemist Ira ek crystal ugati hai, ek baar me ek layer. Uski laboratory me `k` types ki layers hain, yaani pehle `k` lowercase letters. Pehli `i` layers ke baad crystal string `s[1..i]` hai.

Ek string crystal me **aati hai** agar kuch lagataar layers ke types theek yahi hain, isi kram me. `k` letters ki ek non-empty string **just missing** hai agar

- wo crystal me nahi aati, par
- uske lagataar letters se bani har chhoti non-empty string crystal me aati hai.

Isliye jo single letter crystal me abhi tak nahi hai, wo bhi just missing hai, kyunki uska koi chhota hissa hota hi nahi.

Ira har alag just-missing string ka ek bead model banati hai. Length `x` ki string ko `x` beads chahiye.

**Har layer ke baad batao ki us waqt ke saare models ke liye milkar kitne beads chahiye.** Wo har baar zero se shuru karti hai: purane models dobara use nahi hote.

Function `missingBeads(k, s)` likho (Python aur C me: `missing_beads`) jo `n` numbers kram se lautaye.
