Interviews me Kadane "maximum subarray sum", "dinon ka sabse fayde wala stretch", ya roz ke price badlaav par "ek baar khareedo aur ek baar becho" ke roop me aata hai. Ye bade problems ke andar bhi chhupa hota hai. "0/1 string ka 1 segment palat kar sabse zyada 1s pao" +1 aur -1 values par Kadane ban jaata hai. "Grid ka best sub-rectangle" 2 rows fix karta hai, unke beech har column jodta hai, aur un jodon par Kadane chalata hai.

Brute force aur uski cost se shuru karo. Phir niyam do (run negative ho to naya shuru karo) aur wo sahi kyun hai. Phir apne edge cases ka naam lo: sab negative, khaali block allowed hai ya nahi, ties, aur 64-bit jod.

Contests me (ratings lagbhag 1000 se 1400, aur ICPC), Kadane aksar ek bade idea ka 1 kadam hota hai: `a[i] - k` jaise badle hue array par, circular array par do baar, ya lambai ki limit ke liye prefix sums ke saath.
