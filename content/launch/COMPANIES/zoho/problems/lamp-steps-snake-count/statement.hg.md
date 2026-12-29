`n` rows ka pyramid banao; upar se row `i` (1 se shuru) me `i` cards hain. **Pyramid ki picture print karo.**

- Cards upar se, row by row, baante jaate hain. Ginti `1, 2, ..., m` chalti hai aur phir `1` se. Nayi row par dobara shuru **nahi** hoti.
- Rows 1, 3, 5, ... left se right bharti hain.
- Rows 2, 4, 6, ... **right se left** bharti hain.
- Row aise print hoti hai: cards, do padosiyon ke beech ek dot `.`, aur left aur right dono taraf `n - i` dots. To har line me `2n - 1` characters.

Function `lampStairs(n, m)` likho (Python aur C me: `lamp_stairs`) jo `n` lines banaye.
