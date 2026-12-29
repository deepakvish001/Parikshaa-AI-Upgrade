`n` payments kram me hain; `i`-wa `amount[i]` rupaye ka hai. **Positions ke aise pairs `i < j` gino jo saath settle ho sakte hain.**

Do payments saath settle hote hain jab dono baatein sach hon:

- positions ka antar **zyada se zyada `w`** ho;
- amounts ka jod **`d` se divide** ho.

Ek payment kai pairs me ho sakta hai, aur alag positions par barabar amounts alag payments hain.

Function `countPairs(n, w, d, amount)` likho (Python aur C me: `count_pairs`) jo ye ginti lautaye.
