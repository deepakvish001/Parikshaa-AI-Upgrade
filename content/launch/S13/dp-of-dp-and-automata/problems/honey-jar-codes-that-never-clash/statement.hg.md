Ek honey farm har jar ko ek **code** `x` deta hai, ek positive whole number jiske aage zero nahi hote. Jar ke neeche ki seal par number `p · x` hota hai, jahan `p` poore farm ke liye fixed hai.

Code aur seal ek doosre ke upar-neeche chhapte hain, units digits ek hi column me. Dono numbers kisi place (units, tens, hundreds, ...) par **clash** karte hain agar `x` ka is place par digit ho aur `p · x` ka wahan wahi digit ho. Sirf wahi places dekhe jaate hain jo `x` ke paas hain; seal me aage aur digits ho sakte hain.

Code **good** hai agar wo kisi bhi place par clash nahi karta. Jaise `p = 2` ke liye code `13` good hai: seal `26` hai, aur `1 ≠ 2`, `3 ≠ 6`. Code `103` good nahi hai, kyunki uski seal `206` ka tens digit bhi `0` hai.

Farm good codes ko badhte kram me use karta hai. **`q`-th sabse chhota good code batao**, ya `-1` print karo agar good codes `q` se kam hain.

Function `kthCode(p, q)` likho (Python aur C me: `kth_code`) jo code ko digits ki string ki tarah lautaye, ya `"-1"`.
