**Har layer ke baad saari just-missing strings ke models ke liye kul beads batao.** `k` layer types hain, pehle `k` lowercase letters. `i` layers ke baad crystal `s[1..i]` hai.

String **aati hai** agar lagaataar layers ke types theek wahi kram me hon. `k` letters ki non-empty string **just missing** hai agar

- wo nahi aati, par
- uske lagaataar letters ki har chhoti non-empty string aati hai.

To jo akela letter abhi crystal me nahi, wo bhi just missing. Har alag string ka ek model; length `x` ko `x` beads. Har baar ginti zero se.

`missingBeads(k, s)` likho (Python aur C me: `missing_beads`) jo `n` numbers kram se lautaye.
