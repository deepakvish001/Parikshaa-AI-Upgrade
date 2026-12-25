Dussehra mele ke giant wheel me `n` seats hain, circle me `0` se `n - 1` tak numbered. Shuru me seat `0` gate par hai. Ek step **forward** se agli seat gate par aati hai (`n - 1` ke baad `0`). Ek step **backward** se pichhli seat aati hai (`0` se pehle `n - 1`).

Operator ke paas `m` requests hain, kram se. Ek request ek integer `v` hai: seat `0` se shuru karke `v` seats aage gino; agar `v` negative hai to `-v` seats peeche gino. Jis seat par pahuncho use gate par laana hai. Har request ke baad wheel wahin ruka rehta hai.

**Har request ke liye wheel ko sabse chhote raaste se ghumao aur steps batao: forward ke liye positive, backward ke liye negative, aur seat pehle se wahan ho to `0`.** Agar dono raaste barabar lambe hon to forward jao.

Function `wheelTurns(n, requests)` likho (Python aur C me: `wheel_turns`) jo signed steps lautaye.
