**`paid_minutes(come, go, g, a, b)` likho** jo `q` answers ka integer array return kare: **minute `a` aur minute `b` ke beech kitne paid car-minutes hain?** `a` aur `b` arrays hain, har sawaal ki ek entry.

- Car `i` minute `come[i]` par aayi aur `go[i]` par gayi; `n` cars hain.
- **Har** stay ke pehle `g` minute free hain, to paisa `come[i] + g` se `go[i]` tak lagta hai, aur tab tak chali gayi to bilkul nahi.
- Ek hi minute me do cars paid hon to 2 gino.

`n` aur `q` bade hain: har sawaal ke liye cars par Python loop bahut dheema hai.
