Surveyor Meher apne map par ek square site banati hai: saare points jahan `-W ≤ x ≤ W` aur `-W ≤ y ≤ W` hai. Khoonta sirf site ke aise point par gaad sakte hain jiske `x` aur `y` dono **poore numbers** hon.

Town office use `n` setback rules deta hai. Rule `i` teen numbers `a b c` hai, aur kehta hai ki `(x, y)` par khoonta tabhi allowed hai jab `a·x + b·y ≤ c` ho. Khoonte ki jagah **legal** hai agar wo site par ho aur **saare** rules maane.

**Khoonte ki legal jagahein gino.**

Function `countPegs(W, rules)` likho (Python aur C me: `count_pegs`) jo ye ginti lautaye. Ginti 32-bit number se badi ho sakti hai.
