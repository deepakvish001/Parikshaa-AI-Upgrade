Raju kumhaar ke paas mitti ke `n` londe hain, `1` se `n` tak number kiye hue. Har londe ka ek tay positive integer weight hai jo use pata nahi. Uska purana taraazu halke bojh par galat batata hai, isliye wo hamesha **do alag londe saath** tolta hai.

Tumhe `q` events kram se milte hain:

- `+ a b s`: londe `a` aur `b` saath me `s` ke hain. Har reading sach hai.
- `? a b`: londe `a` aur `b` saath me kitne ke hain?

**Har sawaal par, agar pehle wali readings se joint weight tay ho chuka hai to use print karo, warna `-1`.** "Tay" ka matlab: un readings se match karne wale har weight-set me wo sum ek hi aata hai. Weights positive ya integer hain, is baat se kuch bhi kaato mat: readings se match karne wale koi bhi real numbers gine jaate hain.

Function `pairWeights(n, events)` likho (Python aur C me: `pair_weights`) jo sawaalon ke jawab lautaye.
