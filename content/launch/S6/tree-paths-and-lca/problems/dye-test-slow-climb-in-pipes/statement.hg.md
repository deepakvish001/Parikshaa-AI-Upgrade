Ek colony ke water pipes joints ka binary tree banate hain, aur pump sabse upar wale joint par hai. Har joint ka apna number hai. Pipes test karne ke liye plumber minute `0` par joint `s` me rang daalta hai.

Rang har pipe me ek saath failta hai, par ek hi speed se nahi:

- **neeche** jaane me, joint se uske child tak, `1` minute lagta hai;
- **upar** jaane me, joint se uske parent tak, `u` minute lagte hain.

**Wo minute batao jab aakhri joint tak rang pahunchta hai.**

Function `lastDye(root, s, u)` likho (Python aur C me: `last_dye`) jo ye minute lautaye.
