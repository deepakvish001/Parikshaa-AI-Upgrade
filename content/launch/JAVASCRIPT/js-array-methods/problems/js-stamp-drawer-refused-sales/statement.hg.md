**Function `closeDrawer(start, moves)` likho** jo `[left, refused]` return kare: raat ko bache stamps aur refuse hui sales ki ginti.

Drawer `start` stamps se shuru hota hai. Moves ek ek karke hote hain. Positive move `m` se `m` stamps add hote hain. Negative move `m` matlab `-m` stamps bechne ki request. Agar drawer mein utne stamps nahi hain, to **poori sale refuse** hoti hai aur drawer nahi badalta.

`moves` **array nahi hai**. Ye ek sealed register hai jiska ek hi method hai, `moves.reduce(fn, first)`, jo array wale method jaisa chalta hai. Tum ispar loop ya index nahi kar sakte.

Function ke aas paas ka program likha hua hai. Wo har drawer ke liye `closeDrawer` ek baar call karke result print karta hai.
