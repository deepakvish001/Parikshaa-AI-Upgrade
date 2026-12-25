Ek hospital pharmacy ek din ki do lists rakhti hai. Dono me time ke kram me `n` entries hain. `ordered[i]` us dawai ka code hai jo doctor ne entry `i` me likhi. `given[i]` us dawai ka code hai jo counter ne entry `i` me di.

Counter aksar thode alag kram me dawai deta hai. Auditor entries ke stretch `l..r` ko **clean** kehta hai agar us stretch ke andar har medicine code utni hi baar diya gaya jitni baar order hua. Stretch ke andar kram matter nahi karta.

**Clean stretches gino.**

Function `matchingStretches(n, ordered, given)` likho (Python aur C me: `matching_stretches`).
