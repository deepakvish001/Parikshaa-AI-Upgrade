**Kind 1 ke har event ke liye batao ki kitne beads ka waada hota hai.** `m` shelves hain, sabse chhote beads pehle; shelf `j` par `s[j]` beads. `n` me se model `i` sirf shelves `L[i], L[i]+1, ..., R[i]` se beads le sakta hai. Agle model par `L` kabhi kam nahi hota, `R` bhi nahi.

`q` events kram se hain:

- `1 i x`: dukaan model `i` ke liye `x` beads maangti hai. Jitne ho sake utne ka waada karo, par zyada se zyada `x` (`0` bhi ho sakta hai).
- `2 k`: event `k` ka waada poora cancel.

Waada sirf ek number hai. Bead shelf se nahi hatta, aur kaunsa bead kise milega ye kabhi bhi badal sakte ho. Har event ke baad ek plan ho jo **saare** bache waade nibhaye, koi bead do baar nahi. Purana waada kabhi chhota nahi hota.

`promisedBeads(stock, left, right, events)` likho (Python aur C me: `promised_beads`) jo ye numbers kram se lautaye.
