2 chhote mock rounds. Dekho kaise clarify ke jawab code badalte hain.

**Hal kiya udaharan 1: doosri sabse badi value.**

**Interviewer:** Numbers ki ek list di hai, doosra sabse bada return karo.

**Candidate:** Kya values repeat ho sakti hain? 4, 9, 2, 9, 7 ke liye 9 ya 7? Aur agar doosri value hi na ho, jaise 5, 5, 5?

**Interviewer:** Alag values, to 7. Doosri value na ho to NONE chhapo. n 1 se 10^5 tak, values -10^9 se 10^9 tak.

**Candidate:** Values negative ho sakti hain, to -1 ka matlab "jawab nahi" nahi ho sakta. Har value ke saath ek flag rakhunga. Sorting O(n log n) me chalti hai, par mujhe sirf 2 numbers chahiye: `first` aur `second` rakhte hue 1 pass, O(n) time aur O(1) memory. `first` se badi value `first` ko neeche `second` me dhakelti hai; dono ke beech ki value `second` ki jagah leti hai; `first` ki copy kuch nahi badalti.

**Candidate (testing):** 4, 9, 2, 9, 7: `first` pehle 4, phir 9 aur `second` = 4; 2nd 9 copy hai; 7, 4 ko hara deta hai. Jawab 7. Phir 5, 5, 5 aur akela -8 NONE dete hain, aur sirf negatives bhi chalte hain.

**Hal kiya udaharan 2: pehla khaali ticket ID.**

**Interviewer:** Ticket IDs positive integers hain. Use ho rahe IDs diye hain, sabse chhota khaali ID return karo.

**Candidate:** Kya list khaali ho sakti hai? Kya usme 0, negatives ya repeats ho sakte hain?

**Interviewer:** Sabka jawab haan. n 10^5 tak, values -10^9 se 10^9 tak.

**Candidate:** Khaali list 1 deti hai. Brute force: 1, 2, 3 aur aage try karo, har baar list scan karke: O(n²), lagbhag 10^10 steps, bahut dheema. Behtar: n numbers zyaada se zyaada IDs 1 se n tak bhar sakte hain, to jawab zyaada se zyaada n + 1 hai. `seen[x]` sirf 1 ≤ x ≤ n ke liye mark karta hoon, phir 1 se upar chalta hoon: O(n). 10^9 jaisi value chhoot jaati hai.

**Candidate (testing):** 3, 1, -2, 1 se 2. Khaali list se 1. 1 se 5 tak se 6, jo n + 1 hai.

Har program in edge cases ko test cases ki tarah chalata hai, har line par 1 jawab.
