Binary counter 1 ke step me `a` se `b` tak jaata hai: kul kitne bits badalte hain, gino.

Counter number ko **binary** me dikhata hai, jitne bits chahiye utne: sabse right wala 1, agla wala 2 ka, phir 4, 8, aur aise hi. Ek **step** me, `x` se `x + 1`, on ya off hone wala har bit **1 flip** hai. 3 (`011`) se 4 (`100`) 3 flips hain; 4 se 5 1 flip.

**Har pair ke liye counter ke `a` se `b` jaane me hue kul flips print karo.** `a = b` ho to jawab `0`.

Function `flipsFromZero(n)` likho (Python aur C me: `flips_from_zero`) jo 0 se `n` tak ke flips lautaye, aur jawab ke liye use karo.

`b` `10^18` ho sakta hai, to lagbhag `10^18` steps: ek-ek karke bahut dheema. 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
