Variable windows aise aati hain: "bina repeat character ki sabse lambi substring", "zyada se zyada k distinct values wala sabse lamba stretch", "sum kam se kam S wala sabse chhota subarray", "word ka har letter rakhne wali sabse chhoti window" aur "theek k odd numbers wale subarrays gino".

Achha jawab ek raasta pakadta hai:

1. Brute force bolo: har start aur har end, O(n^2).
2. Rule ka naam lo, aur batao wo monotone kyun hai.
3. State aur uska O(1) update batao: ek sum, ek count, ya ek table aur `missing`.
4. Batao answer kahan liya jaata hai: "longest" ke liye shrink ke baad, "shortest" ke liye uske andar, ginti ke liye `r - l + 1`.
5. Amortised argument ke saath kharcha do: har element ek baar aata hai aur zyada se zyada ek baar jaata hai, to O(n).
6. Edge cases se khatam karo: koi jawab nahi, 1 item jo akela rule tod de, poora array, negative values.

Contests me (ratings lagbhag 1200 se 1600), "exactly k" aksar atMost trick maangta hai, aur negative values prefix sums maangti hain. Answer ki lambai par binary search ko aksar ek aasan window se badla ja sakta hai.

> **Note:** Agar interviewer jode "ab values negative ho sakti hain", to window ko jugaad se mat sudhaaro. Batao wo kyun tootti hai, phir prefix sums par jao.
