Ek chhota music model `n` notes ki dhun sunta hai. Wo ek **state** $h$ rakhta hai, `m` numbers ka ek column. Keyboard par `K` keys hain. Key $j$ ki apni matrix $A_j$ aur apna vector $b_j$ hai, aur use sunne par state aise badalti hai:

$$h \leftarrow A_j\, h + b_j$$

Notes ek ke baad ek sune jaate hain, baayein se daayein. Lambi dhun ko kai tukdon mein padha jaata hai: har tukde ke liye tumhe shuru ki jagah, rukne ki jagah aur tukde ke pehle note se theek pehle ki state milti hai.

**`play_stretches(A, b, notes, left, right, start)` likho.**

- `A` ki shape (K, m, m) hai aur `b` ki shape (K, m).
- `notes` lambai `n` ka integer array hai: har note ki key, 0 se K - 1 tak. Notes ki ginti bhi 0 se hai.
- `left` aur `right` lambai `q` ke integer arrays hain. Tukda $i$ ye notes sunta hai: `left[i]`, `left[i] + 1`, ..., `right[i] - 1`. `right[i]` wala note **nahi** suna jaata.
- `start` ki shape (q, m) hai: row $i$ tukde $i$ se pehle ki state hai.

Shape (q, m) ka array return karo, jiski row $i$ tukde $i$ ke baad ki state hai. Agar `left[i]` aur `right[i]` barabar hain, to koi note nahi suna jaata aur state waisi hi rehti hai. Tukde ek doosre par asar nahi daalte. Inputs ko mat badalna.

Tukde hazaaron ho sakte hain, har ek lagbhag poori dhun jitna lamba, isliye har tukde ka har note dobara sunna bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
