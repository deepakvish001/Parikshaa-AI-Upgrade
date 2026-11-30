Lucknow ke ek board exam hall me students `n` seats ki ek lambi row me baithe hain, darwaaze par seat 1 se door ki deewar par seat `n` tak. Nakal rokne ke liye **odd** seats (seat 1, seat 3, seat 5, ...) wale students ko question paper set A milta hai. Paper baantne ke liye invigilator ko unke roll numbers chahiye, seat ke kram me.

**Seats 1, 3, 5 aur aage ke students ke roll numbers print karo.**

Roll numbers size `n` ke array `a` me rakhe hain, jahan seat 1 box `0` hai, seat 2 box `1`, aur seat `s` box `s - 1`. To odd seats boxes `0, 2, 4, ...` hain.

Function `oddSeats(a)` likho. Ye size `(n + 1) / 2` (neeche round karke) ka naya array lautata hai jisme odd seats ke roll numbers hon, seat 1 pehle. Baaki program input padhta hai aur wo array ek line me, single spaces ke saath, print karta hai.

Hamesha kam se kam 1 seat hoti hai, aur seat 1 hamesha odd hai, isliye jawab kabhi khaali nahi hota. Do students ka roll number ek jaisa dikh sakta hai (hall ticket par chhapai ki galti), isliye jo bhi number chuno, sab print karo, dohraye hue bhi.
