Ek tape me `n` nishaan hain aur code word me `m`. Har nishaan dot `.`, dash `-`, ya padha na ja sake to `?` hai, tape aur word dono me.

Word ko tape par start `s` se rakho, jagahon `s, ..., s+m-1` par. Word ki jagah `j` ek **slip** hai agar tape ka aur word ka nishaan dono padhne layak hain aur alag hain. `?` se kabhi slip nahi hoti.

**Wo har start nikalo jahan zyada se zyada `2` slips hain, aur har ek ke liye batao ki word ki kaunsi jagahein slip hain.**

Function `nearMatches(tape, word)` likho (Python aur C me: `near_matches`). Har result me ek start aur uski slip jagahein hain.
