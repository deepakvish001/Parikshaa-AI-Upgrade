**Jagah `1` se jagah `n` tak ka wo ek route chuno jo lagataar sabse zyada minutes tak chalta hai, aur wo ginti batao.** Agar koi route ek minute bhi na chale, to `0` do.

- Campus me `n` jagah hain jinhe `m` two-way corridors jodte hain.
- Corridor `i` jagah `u_i` aur `v_i` ko jodta hai. Wo minute `l_i` se minute `r_i` tak khula hai, dono shamil.
- Route corridors ki ek tay chain hai. Kisi minute me wo tabhi **chalta** hai jab us minute me uske saare corridors khule hon.
- Chalne me time nahi lagta: sirf khulne ke ghante matter karte hain.

`longestStay(n, u, v, l, r)` likho (Python aur C me: `longest_stay`) jo minutes ki ginti lautaye.
