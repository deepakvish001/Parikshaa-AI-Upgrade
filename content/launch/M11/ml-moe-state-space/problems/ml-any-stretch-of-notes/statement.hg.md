Dhun ke bahut saare tukdon ke liye, diye shuruaati state se wo tukda bajane ke baad ka **state** $h$ (`m` numbers ka column) nikaalo.

Keyboard me `K` keys hain. Key $j$ ki apni matrix $A_j$ aur vector $b_j$ hai, aur use sunne se state aise badalta hai:

$$h \leftarrow A_j\, h + b_j$$

Notes ek ke baad ek, baayein se daayein sune jaate hain.

**`play_stretches(A, b, notes, left, right, start)` likho.**

- `A` ki shape (K, m, m) aur `b` ki (K, m) hai.
- `notes` `n` length ka integer array hai: har note ki key, 0 se K - 1. Notes bhi 0 se numbered hain.
- `left` aur `right` `q` length ke integer arrays hain. Tukda $i$ notes `left[i]`, `left[i] + 1`, ..., `right[i] - 1` sunta hai. `right[i]` wala note **nahi** suna jaata.
- `start` ki shape (q, m) hai: row $i$ tukde $i$ se pehle ka state.

**(q, m) shape ka array return karo** jiski row $i$ tukde $i$ ke baad ka state ho. Agar `left[i]`, `right[i]` ke barabar hai, to koi note nahi suna jaata aur state waisa hi rehta hai. Tukde ek doosre ko nahi chhoote. Inputs ko mat badalna.

Hazaaron tukde ho sakte hain, har ek lagbhag poori dhun jitna lamba, isliye har tukde ka har note dobara sunna bahut slow hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
