Ye tricks aise aati hain: "gaayab number dhoondho", "saare duplicates dhoondho", "pehla gaayab positive", "0s, 1s aur 2s sort karo", "majority element" aur "array badle bina duplicate dhoondho". Asli test aksar follow-up hota hai: "ab O(1) extra space me karo".

Achha jawab ek raasta chalta hai:

1. Pehle hash-set ya counting wala jawab do, uski cost ke saath.
2. Hook pehchano: values 1 se n, sirf 3 tarah ki values, ya vaada ki gayi majority.
3. Trick ka naam lo, aur batao ki wo safe kyun hai.
4. Cost batao: O(n) time aur O(1) extra space.
5. Batao tumne kya chhoda: input badla, ya verify pass chahiye.
6. Edge cases se khatam karo: n = 1, saari values barabar, gaayab value n hai, aur koi majority nahi.

Contests me (ratings lagbhag 1100 se 1600), memory kam hi limit hoti hai, to ye ideas kisi bade problem ka 1 kadam bankar aate hain. "Kya ye 1 se n ka permutation hai?" ek cyclic-sort check hai. Segment par "aadhe se zyada" wala test vote use karta hai. Pivot ke aas-paas 3-way split three-colour partition hai.

> **Note:** "Tum input nahi badal sakte" Floyd's walk ya read-only vote ka ishaara hai.
