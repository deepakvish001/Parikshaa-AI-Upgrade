Har sawaal **theek ek** expert (tutor) ko do, taaki total score **jitna ho sake utna bada** ho, aur koi tutor `cap` se zyada sawaal na le.

`E` tutors aur `n` sawaal hain. `S[i, e]` batata hai ki tutor $e$ sawaal $i$ ke liye kitna theek hai. Scores whole numbers hain, negative bhi ho sakte hain. Jagah hamesha kaafi hai: `cap * E` kam se kam `n` hai.

$$\text{total} = \sum_i S_{i,\ \text{seat}_i}$$

**`best_seats(S, cap)` likho.** `S` (n, E) shape ka integer array hai. `n` length ka **integer array `seat` return karo**, har sawaal ka tutor, 0 se numbered. Kai jawab sabse bade total tak pahunchein to koi bhi do. Input ko mat badalna.

Har sawaal ko baari baari apna best khaali tutor chunne dena kaafi nahi: pehle wala sawaal wo jagah le sakta hai jiski baad wale ko kahin zyada zarurat thi.

Tutors kam hain, zyada se zyada 8, par sawaal 2000 tak.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
