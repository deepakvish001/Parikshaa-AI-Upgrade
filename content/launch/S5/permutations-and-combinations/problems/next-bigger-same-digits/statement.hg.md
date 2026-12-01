Lakshmi Mysuru Dasara exhibition me lucky-draw stall chalati hai. Har visitor ko ek token number `n` milta hai. Doosre round ke liye wo ek khel khelti hai: round do ka winner wo token hai jo `n` ke **bilkul same digits** kisi aur kram me use karta hai, aur jo **`n` se bada sabse chhota number** hai.

`n = 1432` ke liye, digits 1, 2, 3, 4 waale jo numbers 1432 se bade hain wo 2134, 2143, 2314, aur aise hi hain; sabse chhota `2134` hai. `n = 4321` ke liye uske digits ki koi arrangement badi nahi, to koi winner nahi.

**Har `n` ke liye, `n` se bada sabse chhota number print karo jo bilkul same digits use kare, ya `-1` agar aisa koi nahi.**

- Same digits matlab same digits, same ginti ke saath: `115` `151` ban sakta hai, par `155` nahi.
- Jawab me `n` jitne hi digits hain (bada number 0 se shuru nahi ho sakta).
- `n` `10^18` jitna bada ho sakta hai, to use 64-bit integer ki tarah padho.

Ek function `nextPerm(d)` likho (Python aur C me: `next_perm`) jo digit array `d` ko dictionary order ki agli arrangement me badal de aur true lautaye, ya false lautaye agar `d` pehle se sabse badi arrangement hai. Phir `nextBigger(n)` (Python aur C me: `next_bigger`) use use karta hai. C++ ki library me `next_permutation` hai, par yahan kadam tum khud likhte ho:

- **pivot** dhoondho: right se pehla digit jo apne baad waale digit se chhota hai (agar koi nahi, to false lautao);
- use **uske right ke us sabse chhote digit se swap karo jo usse bada hai**;
- pivot ke baad sab kuch **ulta** karo.
