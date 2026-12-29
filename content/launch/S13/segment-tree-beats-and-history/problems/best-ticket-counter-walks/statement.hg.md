**Din `t` ke sawaal ke liye houses `l` se `r` ke saare logon ka din `1, 2, ..., t` milakar kul cost (minutes) batao.** Road par `n` ghar `1` se `n` hain; ghar `i` se `p` tak `|i - p|` minute.

Har ghar se ek insaan roz ticket leta hai. Ghar `p` ka counter, waiting time `x`, ghar `i` ko `|i - p| + x` padta hai. Sab sabse sasta lete hain.

`q` din hain, har din ek event:

- `1 p x`: subah `p` par waiting time `x` wala counter khulta hai, usi din se use hota hai, kabhi band nahi. Ek ghar par kai ho sakte hain.
- `2 l r`: shaam ko sawaal.

Din 1 hamesha type 1. Sawaal wale din bhi ticket liye jaate hain.

`walkingTotal(n, events)` likho (Python aur C me: `walking_total`) jo order me jawab lautaye.
