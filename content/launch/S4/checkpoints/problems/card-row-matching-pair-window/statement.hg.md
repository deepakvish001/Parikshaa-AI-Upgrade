`n` cards ek row me pade hain, aur card `i` par number `c[i]` likha hai. Tum lagataar cards ka ek block chunte ho. Block ka score usme same number wale cards ke **pairs** ki ginti hai. Jo number `t` baar aata hai, wo `t · (t - 1) / 2` pairs deta hai.

Block **accha** tab hai jab uska score **kam se kam `lo` aur zyada se zyada `hi`** ho.

**Acche blocks gino.** Do blocks alag hain jab unka shuru ya aakhri card alag ho.

Function `countBalancedBlocks(lo, hi, c)` likho (Python aur C me: `count_balanced_blocks`) jo ye ginti lautaye.
