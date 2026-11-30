Interview me prefix sums pehle 10 minute ka auzaar hain. Sawaal shayad hi "prefix" kehta hai. Wo kehta hai: bahut saari range queries ka jawab do; wo jagah dhoondho jahan dono sides barabar hon; jod `k` wale subarrays gino; sabse lamba hissa dhoondho jisme jitne 0s utne hi 1s hon. Tumhara pehla kaam andar chhupa range ka jod dekhna hai.

Pehle brute force bolo: "har query par loop O(n·q) hai". Phir prefix ka plan aur uska O(n + q) time do. Jin 2 jaalon se bachte ho unka naam lo: off-by-one aur overflow. Interviewer dono sunna chahte hain.

Contests me (lagbhag 1000 se 1300 rating wale problems, aur ICPC regionals), prefix sums shayad hi poora problem hote hain. Wo ek bade idea ke andar 1 kadam hote hain: answer par binary search, two pointers, hash map se ginti, ya prefix sums ka 2D grid. Jis problem me `n, q ≤ 2 · 10^5` aur values 10^9 tak hon, wo lagbhag hamesha 64-bit prefix chahta hai.
