`n` islands `n - 1` bridges se is tarah jude hain ki har island se har island tak ja sakte hain. Island `i` par `a_i` crates machhli hai. Ek island ko **market** chuna jaata hai.

Do fishers, Meena aur Joseph, baari-baari chalte hain, aur Meena shuru karti hai. Ek move ye hai: market ke alawa koi ek island chuno jis par crates hain, aur uske **ek ya zyada** crates **ek bridge** paar karke market ki taraf wale agle island par le jao. Market par pahunche crates phir kabhi nahi hilte. Jo move nahi kar sakta wo haarta hai. Dono sabse achha khelte hain.

Move **winning first move** hai agar use chalne ke baad bhi Meena jeetti hai. Do moves alag hain agar island alag ho ya crates ki ginti alag ho.

**Har island ko market maan kar winning first moves ki ginti batao.**

Function `winningMoves(n, parent, crates)` likho (Python aur C me: `winning_moves`) jo ye `n` numbers lautaye.
