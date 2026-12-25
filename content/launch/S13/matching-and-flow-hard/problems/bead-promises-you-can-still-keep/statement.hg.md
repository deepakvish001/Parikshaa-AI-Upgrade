Ek necklace workshop apne moti `m` shelves par rakhti hai, sabse chhote moti se sabse bade tak. Shelf `j` par `s[j]` moti hain. Workshop `n` necklace models banati hai. Model `i` sirf shelves `L[i], L[i]+1, ..., R[i]` ke moti le sakta hai. Baad ke models bade moti lete hain: ek model se agle model par `L` kabhi kam nahi hota, aur `R` bhi kabhi kam nahi hota.

Kram se `q` events hote hain. Event do me se ek tarah ka hai:

- `1 i x`: ek dukaan model `i` ke liye `x` moti maangti hai. Workshop jitne ho sake utne moti ka waada karti hai, par zyada se zyada `x`. Waada `x` se kam bhi ho sakta hai, `0` bhi.
- `2 k`: event `k` me kiya gaya waada poora cancel ho jaata hai.

Waada sirf ek number hai. Koi moti shelf se nahi hatta, aur kaunsa moti kis dukaan ko jaayega, ye plan workshop kabhi bhi badal sakti hai. Niyam bas ye hai: har event ke baad ek aisa plan hona chahiye jo **saare** waade nibhaye jo cancel nahi hue, aur koi moti do baar na lage. Purana waada kabhi chhota nahi kiya jaata.

**Kind 1 ke har event ke liye batao ki workshop kitne moti ka waada karti hai.**

Function `promisedBeads(stock, left, right, events)` likho (Python aur C me: `promised_beads`) jo ye numbers kram se lautaye.
