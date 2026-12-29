**`q`-th sabse chhota good code batao, ya `-1` agar good codes `q` se kam hain.**

- **Code** `x` ek positive whole number hai jiske aage zero nahi. Uski seal number `p · x` hai, jahan `p` fixed hai.
- Code aur seal ko upar-neeche likho, units digits ek hi column me.
- Wo kisi place (units, tens, hundreds, ...) par **clash** karte hain agar `x` ka us place par digit ho aur `p · x` ka wahan wahi digit ho. Sirf `x` wale places dekhe jaate hain; seal me aage aur digits ho sakte hain.
- Code **good** hai agar wo kisi bhi place par clash nahi karta.

Jaise `p = 2` ke liye code `13` good hai: seal `26` hai, aur `1 ≠ 2`, `3 ≠ 6`. Code `103` good nahi hai, kyunki uski seal `206` ka tens digit bhi `0` hai.

Function `kthCode(p, q)` likho (Python aur C me: `kth_code`) jo code ko digits ki string ki tarah lautaye, ya `"-1"`.
