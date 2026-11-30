Lucknow ke ek board exam centre me `h` exam halls hain, 1 se numbered, aur har hall me theek `s` seats hain, wo bhi 1 se numbered. Students ke roll numbers `1, 2, ..., h · s` hain.

Seats **hall-dar-hall** bharti hain: roll number 1 se `s` tak hall 1 me baithte hain (roll 1 seat 1 par, roll 2 seat 2 par, aur aise hi), agle `s` roll numbers hall 2 me, aur aise hi jab tak aakhri hall bhar na jaaye.

Exam ki subah students apna roll number lekar help desk par aate hain. **Har roll number ke liye hall aur seat print karo.**

Isse do functions se likho:

- `hallOf(roll, s)` roll number ka hall number lautata hai;
- `seatOf(roll, s)` us hall ke andar seat number lautata hai.

Unke aas-paas ka program input padhta hai, poochhe gaye roll numbers ek array me rakhta hai, aur har ek ke liye `hall seat` print karta hai. Dono numbers 1 se shuru hote hain, 0 se nahi. Ek centre me `10^10` tak students ho sakte hain, isliye roll number `2147483647` se bada ho sakta hai: 64-bit type lo. Ek hi roll number ek se zyada baar poocha ja sakta hai; har baar jawab do.
