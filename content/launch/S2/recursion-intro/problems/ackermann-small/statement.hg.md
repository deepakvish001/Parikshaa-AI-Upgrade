Robotics club me Sir class ko do poore numbers ka ek ajeeb function `A(m, n)` dete hain. Ye teen niyamon se define hota hai:

- `A(0, n) = n + 1`;
- `A(m, 0) = A(m − 1, 1)` jab `m ≥ 1`;
- `A(m, n) = A(m − 1, A(m, n − 1))` jab `m ≥ 1` aur `n ≥ 1`.

Teesra niyam `A` ko `A` ki ek doosri call ke **andar** bulata hai. Rohan kehta hai ki doosra number badh sakta hai, to calls shayad kabhi khatam na hon. Sir kehte hain ki wo hamesha khatam hoti hain. Tumhara program dikhayega ki kaun sahi hai.

Tumhe `t` pairs `m n` milte hain. **Har pair ke liye `A(m, n)` print karo.**

Ise ek recursive function `ackermann(m, n)` se likho jo teeno niyam theek waise hi follow kare.

Har test me `m ≤ 3` aur `A(m, n) ≤ 4000` hai, to call stack zyada se zyada lagbhag 4000 frames gehra hai. Ek test ke saare jawab milakar zyada se zyada 6000 hain.
