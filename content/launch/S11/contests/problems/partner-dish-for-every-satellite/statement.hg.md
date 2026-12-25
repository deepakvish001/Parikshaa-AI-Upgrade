`m` radio bands hain aur `n` satellites. Band `b` (number `0` se `m - 1`) ke `w_b` points hain. Satellite `i` kuch bands pakad sakta hai, jo number `a_i` se diye hain: `a_i` ka bit `b` `1` hai agar wo band `b` pakadta hai.

Do alag satellites ka **pair** har wo band cover karta hai jo kam se kam ek pakadta hai. Pair ka score cover hue bands ke points ka total hai.

**Har satellite `i` ke liye `i` wale pair ka best score batao, aur gino ki kitne doosre satellites `j`, `i` ke saath ye score banate hain.** Barabar set wale satellites bhi alag satellites hain.

Function `partners(m, w, a)` likho jo har satellite ke liye ye do numbers lautaye.
