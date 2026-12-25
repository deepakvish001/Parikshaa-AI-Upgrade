Ek hostel warden ke paas `n` students hain. Student `i` ka roll number `a[i]` hai. Do students ek room tabhi share kar sakte hain jab dono niyam sach hon:

- unke roll numbers ka **sum** `k` se divisible ho, aur
- unke roll numbers ka **difference** `m` se divisible ho.

Number `x`, `d` se **divisible** tab hota hai jab kisi integer `t` ke liye `x = d · t` ho. Isliye `0` har `d` se divisible hai.

**Aise students ke pairs gino jo ek room share kar sakte hain.** Pair matlab do alag students, aur pair ke andar order matter nahi karta. Same roll number wale do students bhi do alag students hain.

Function `countRoomPairs(k, m, a)` likho (Python aur C me: `count_room_pairs`).
