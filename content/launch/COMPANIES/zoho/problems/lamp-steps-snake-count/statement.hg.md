Diwali ke liye Meera farsh par `n` rows ka diyon ka pyramid banati hai. Upar se row `i` (1 se shuru) me `i` diye hain. Har diye par ek number card rakha jaata hai.

Cards upar se, row by row, baante jaate hain. Ginti `1, 2, ..., m` chalti hai aur phir `1` se dobara shuru hoti hai. Nayi row par ginti dobara shuru **nahi** hoti.

Meera saanp ki tarah chalti hai. Rows 1, 3, 5, ... me wo cards left se right rakhti hai. Rows 2, 4, 6, ... me wo unhe **right se left** rakhti hai.

Ek row ki picture aise banti hai: us row ke cards, do padosiyon ke beech ek dot `.`, aur left aur right dono taraf `n - i` dots. To har line me `2n - 1` characters hote hain.

**Pyramid ki picture print karo.**

Function `lampStairs(n, m)` likho (Python aur C me: `lamp_stairs`) jo `n` lines banaye.
