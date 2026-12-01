Fixed windows aise aati hain: "k dinon ka maximum sum", "har k values ka average", "size k ki har window me distinct values", "text me ek word ke saare anagrams dhoondho" aur "kya text me word ka koi permutation hai". Interviewer aksar pehle O(nk) idea maangta hai, phir kehta hai: "Kya isse behtar kar sakte ho?"

Achha jawab ek raasta pakadta hai:

1. Brute force aur uska kharcha bolo: (n - k + 1) · k.
2. Overlap dikhao: paas-paas ki 2 windows k - 1 values share karti hain.
3. Update ka naam lo: 1 value andar, 1 value bahar, har ek O(1).
4. Batao kya rakhte ho: ek sum, ya count table ke saath ek `kinds` ya `bad` number.
5. Kharcha do: O(n) time, sum ke liye O(1) space, table ke liye O(alphabet).
6. Edge cases se khatam karo: k = 1, k = n, k > n agar allowed ho, negative values, overflow.

Contests me (ratings lagbhag 1000 se 1300), window aksar ek bade idea ke andar 1 kadam hoti hai. "Kam se kam badlaav se lagaatar k din sab achhe banao" bure dinon ki window count hai. Circular array `i % n` ke saath end ke aage chal kar sambhaala jaata hai.

> **Note:** Agar window ka size fixed nahi ("sum kam se kam S wala sabse chhota hissa"), to ye variable window hai: agla chapter.
