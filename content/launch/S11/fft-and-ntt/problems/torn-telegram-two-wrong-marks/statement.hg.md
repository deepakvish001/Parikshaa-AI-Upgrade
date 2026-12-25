Ek telegraph clerk ke paas `n` nishaanon ka phata hua tape hai. Wo `m` nishaanon ka ek code word dhoondh raha hai. Har nishaan dot `.`, dash `-`, ya padha na ja sake to `?` hai. Ye tape aur word dono par lagta hai.

Word ko tape par start `s` se rakho, jagahon `s, ..., s+m-1` par. Word ki jagah `j` ek **slip** hai agar tape ka nishaan aur word ka nishaan dono padhne layak hain aur alag hain. `?` se kabhi slip nahi hoti.

**Wo har start nikalo jahan zyada se zyada `2` slips hain, aur har ek ke liye batao ki word ki kaunsi jagahein slip hain.**

Function `nearMatches(tape, word)` likho (Python aur C me: `near_matches`). Har result me ek start aur uski slip jagahein hain.
