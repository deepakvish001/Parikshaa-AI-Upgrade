Ek coaching app mein `E` tutors aur `n` sawaal hain. Router ne har jodi ko ek score diya hai: `S[i, e]` batata hai ki tutor $e$ sawaal $i$ ke liye kitna sahi hai. Scores poore numbers hain aur negative bhi ho sakte hain.

Har sawaal **theek ek** tutor ko jaata hai, aur koi tutor `cap` se zyada sawaal nahi leta. Jagah hamesha kaafi hai: `cap * E` kam se kam `n` hai.

$$\text{total} = \sum_i S_{i,\ \text{seat}_i}$$

**`best_seats(S, cap)` likho.** `S` shape (n, E) ka integer array hai. Lambai `n` ka integer array `seat` return karo, har sawaal ka tutor, 0 se ginkar, taaki total **jitna bada ho sake utna** ho. Agar kai jawab sabse bade total tak pahunchte hain, to koi bhi return karo. Input ko mat badalna.

Har sawaal ko baari baari apna sabse achha khaali tutor chunne dena kaafi nahi hai: pehle aaya sawaal wo jagah le sakta hai jo baad wale ko kahin zyada chahiye.

Tutors kam hain, zyada se zyada 8, par sawaal 2000 tak hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
