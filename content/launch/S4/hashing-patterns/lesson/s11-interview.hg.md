Ye patterns kai pasandida sawaalon ke peeche hain: "two sum", "count pairs with a given sum or difference", "majority element", "first unique character", "group anagrams", "count pairs divisible by k" aur "isomorphic strings". Lagbhag 1000 se 1400 rating wale contests me ye badi problems ke andar aate hain, aksar key me ek twist ke saath.

Achha jawab ek raasta pakadta hai:

1. Pehle brute force bolo: har pair, O(n²). n = 10^5 par ye lagbhag 5·10^9 checks hain.
2. Poochho ki dekhe ja chuke items ke baare me kya yaad rakhna hai: ginti, pehla index ya list.
3. Key ka naam lo: value, `T - x`, remainder, sorted word ya `(min, max)` pair.
4. Kram bolo: pehle dekho, phir daalo, aur ye har pair ko ek baar kyun ginta hai.
5. Kharcha batao: O(n) average time aur O(n) memory; sorted-word keys ke saath O(n·L log L).
6. Zor se jaancho: T = 2x, saari values barabar, negative values, n = 1 aur sabse bada jawab.

> **Note:** Aam follow-up hai "agar memory tight ho to?" Array sort karo aur 2 pointers lo: O(1) extra memory aur O(n log n) time, par asli positions kho jaati hain jab tak tum (value, index) pairs sort na karo.
