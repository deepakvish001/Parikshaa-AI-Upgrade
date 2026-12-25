Ek lambe flyover par `n` traffic signals hain, ek sire se `1` se `n` tak number wale. Point `0` power room hai, jo kabhi fail nahi hota.

Signal `i` tak ek poore stretch ke har point se cable aata hai: points `l_i, l_i + 1, ..., r_i`, jahan `0 ≤ l_i ≤ r_i < i`. Signal tab tak jalta hai jab tak wo khud theek hai aur uske stretch ke **kam se kam ek** point me power hai. Power room me hamesha power hai, aur jo signal jalta hai wo power aage deta hai. Aaj saare signals jal rahe hain.

**Har signal `x` ke liye batao ki sirf signal `x` kharab ho to kitne doosre signals andhere me chale jayenge.** Kharabiyan alag alag hain: har ek se pehle saare signals phir se theek hote hain.

Function `darkSignals(n, first, last)` likho (Python aur C me: `dark_signals`) jo `n` jawab lautaye. Yahan `first[i]` matlab `l_i` aur `last[i]` matlab `r_i`.
