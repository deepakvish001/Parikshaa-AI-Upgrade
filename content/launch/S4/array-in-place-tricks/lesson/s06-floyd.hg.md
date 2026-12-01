Ab ek twist. Array me n + 1 values hain, har ek 1 se n, to koi value dohraati hai. Use **array badle bina** dhoondho, O(1) extra memory ke saath. Sorting, marking aur cyclic sort sab likhte hain, to wo bahar.

Array ko linked list ki tarah padho: index i index `a[i]` ki taraf point karta hai. Index 0 se shuru karo. Koi value 0 nahi, to walk kabhi 0 par wapas nahi aata aur loop me hi khatam hota hai. Dohraayi value v ki taraf 2 indexes point karte hain, to loop index v par shuru hota hai.

`2 6 4 1 3 5 4` lo, n = 6 ke saath:

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[index] | 2 | 6 | 4 | 1 | 3 | 5 | 4 |

Walk hai 0 → 2 → 4 → 3 → 1 → 6 → 4 → … Index 4 tak 2 se bhi aur 6 se bhi pahunchte hain, to loop 4 par shuru hota hai: dohraayi value.

Floyd ka tareeka ye shuruaat 2 phases me dhoondhta hai:

1. `slow` ek baar me 1 kadam chalta hai aur `fast` 2, jab tak wo loop ke andar mil na jaayein.
2. `slow` ko wapas index 0 par rakho. Ab dono ko ek saath, 1 kadam ek baar me, chalao. Wo loop ki shuruaat par milte hain.

Phase 2 kyun chalta hai? Maan lo loop se pehle ka raasta t kadam ka hai. Milte waqt `slow` ne k kadam liye hain aur `fast` ne 2k. Extra k kadam poore loops hain. To milne ki jagah se t aur kadam loop ki shuruaat par le jaate hain, jaise index 0 se t kadam.

Yahan phase 1 4 rounds ke baad index 1 par milta hai, aur phase 2 2 aur me 4 tak pahunchta hai: **Worked example 4** me "floyd 4 in 6 steps". Time O(n), extra memory O(1), aur kuch likha nahi jaata.
