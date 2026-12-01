Interview me jawab par search lagbhag kabhi label ke saath nahi aata. Sawaal speeds, capacities, dinon ya dooriyon ke baare me hota hai, aur "smallest maximum" ya "largest minimum" shabd shayad aayein hi nahi. 3 signals:

- jawab ek **badi range** (10^9 ya 10^18 tak) me **1 number** hai;
- **"kya x kaafi hai?"** check karna aasaan hai, aksar 1 greedy pass;
- bada x hamesha aasaan hai (ya hamesha mushkil).

**Ise kaise samjhaayein.** Interviewers is order me 5 cheezein chahte hain: decision sawaal; ye monotonic kyun hai, 1 sentence me; check aur wo sahi kyun hai; `lo` aur `hi`, har ek ke reason ke saath; aur cost, log(range) × check. Code karne se pehle inhe bolo. Code tab 15 lines ka hai, aur interviewer pehle se us par bharosa karta hai.

**Aam follow-ups.** "Agar jawab real number ho sakta hai to?" (fixed rounds, jaise 100, ka search karo aur ruko). "Agar k 0 hai to?" (check tab bhi chalna chahiye). "Kya tum binary search se bach sakte ho?" (kabhi formula hota hai, jaise 2 sorted lists ke liye, par search pehla safe jawab hai). "Tumhara jod sabse badi kaunsi value tak ja sakta hai?" (ek number ke saath taiyaar raho, jaise 10^14).

**Contests** me yahi idea kahaniyon ke peeche chhupta hai: sabse chhoti speed, sabse bada tukda, sabse chhota time. Check ek greedy ho sakta hai, sorted array par 2 pointers wali ginti, ya `x / t[i]` ka jod. Agar brute force har jawab try karta hai aur jawab bahut saare hain, to jawab par search pehli cheez hai jo try karni chahiye.
