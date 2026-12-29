Wheel me `n` seats hain, circle me `0` se `n - 1` tak; shuru me seat `0` gate par hai. Ek step **forward** se agli seat gate par aati hai (`n - 1` ke baad `0`), ek step **backward** se pichhli.

`m` requests order me aati hain. Request ek integer `v` hai: seat `0` se `v` seats aage gino, ya `v` negative ho to `-v` seats peeche. Us seat ko gate par laana hai, aur wheel wahin ruka rehta hai.

**Har request ke liye sabse chhote raaste se ghumao aur steps batao: forward ke liye positive, backward ke liye negative, seat pehle se wahan ho to `0`.** Dono raaste barabar hon to forward jao.

Function `wheelTurns(n, requests)` likho (Python aur C me: `wheel_turns`) jo signed steps lautaye.
