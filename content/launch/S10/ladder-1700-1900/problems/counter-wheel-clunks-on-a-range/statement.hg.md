Range ke wo numbers `x` gino jinme `K` jodne par theek `c` carries aati hain.

Ek counter me number wheels hain. Reading `x` me `K` jodne par wheels ghoom kar `x + K` dikhati hain. Jab koi wheel `9` se `0` hokar left wali wheel ko dhakka deti hai, wo ek **clunk** hai. Dhakka khaane wali wheel bhi palat kar aage dhakka de sakti hai, wo ek aur clunk hai.

Yaani clunks ki ginti wahi hai jo `x` aur `K` ko haath se jodne par carries ki. Counter me jitni chahiye utni wheels hain, aur bina use wali `0` dikhati hain.

**Har sawaal `L R K c` ke liye `L ≤ x ≤ R` wale wo readings `x` gino jinme `K` jodne par theek `c` clunks hon.**

Function `countReadings(L, R, K, c)` likho (Python aur C me: `count_readings`).
