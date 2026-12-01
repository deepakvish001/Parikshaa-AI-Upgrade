Interviews me ye chapter har binary search sawaal ka doosra aadha hai. "Binary search likho" ke baad follow-up lagbhag hamesha inme se 1 hota hai: kisi value ki first aur last position, kisi value ki ginti, rotated array me search, rotated array ka minimum, peak element, ya 2 sorted arrays ka median. Aakhri wala ek jaana-maana mushkil sawaal hai. Saaf predicate ke saath saaf partition alag dikhta hai.

Interviewers kya sunte hain:

- **Predicate, zor se bola hua.** "Mujhe pehla i chahiye jahan `a[i] >= x`; ye pehle false aur phir true hai, to first true chalega."
- **Default.** "Agar kuch true nahi, to `ans` n rehta hai, aur array padhne se pehle main ye check karta hoon."
- **Proof ka khaaka.** "`lo` ke baayen sab false hai, `hi` ke daayen sab true."
- **Repeats wala sawaal.** Rotated array ke liye khud se bolo ki repeats worst case ko O(n) banate hain, aur kyun.

Contests me boundary searches badi problems ke andar chhupe hote hain. Aam phrases: "sabse pehla din", "aakhri position", "kitni values beech me hain", "k-th sabse chhoti", "shift ke baad", "sabse oonchi jagah". n, q ≤ 2 · 10^5 jaisi limits har query par scan ko rok deti hain, to plan hai: ek baar taiyaari karo (sort, prefix sums, turn, peak), phir har query ka jawab 1 ya 2 boundary searches se do, kul O((n + q) log n) me.
