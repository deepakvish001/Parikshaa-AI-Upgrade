Interview me bit questions chhote hote hain, isliye interviewer dhyaan se sunta hai ki tum unhe kaise samjhaate ho. Wo 3 cheezein dekhta hai. Kya tum facts jaante ho: two's complement, XOR ke rules, `x & (x - 1)` aur `x & -x`? Kya tum types sahi likhte ho, jahan zaroori ho wahan 64-bit shift ke saath? Aur kya tum 1 sentence me bata sakte ho ki trick kyun kaam karti hai?

Baar baar aane wale sawaal: kya x power of two (ya 4 ki power) hai; set bits gino; 2 numbers me kitne bits alag hain; har number 2 baar sirf ek ko chhod kar; 0 se n me missing number; 32-bit number ke bits ulto; bina temporary ke 2 numbers swap karo; bina `+` ke 2 numbers jodo.

Contests me bits 800 se 1200 rating ki kai problems ka main idea hain: bit check karo, list ka XOR lo, group ka AND ya OR. Baad me wo tool hain: agle chapter me subsets ke liye masks, bitmask DP, `i & -i` wale Fenwick trees, aur 64 steps 1 me karne ke liye `bitset`.

**Jawab dene ka tareeka.** Pehle bit fact bolo, phir code, phir check. Jaise: "Power of two me theek 1 set bit hota hai. `x & (x - 1)` sabse neeche ka set bit clear karta hai, to ye 0 tabhi hai jab 1 hi bit tha. Main x > 0 bhi check karta hoon, kyunki 0 AND test paas kar leta hai." Phir haath se 1 udaharan try karo, jaise 8 = `1000` aur 7 = `0111`.

**Edge cases bolo.** 0, −1 (sab 1s), sabse chhota negative number, bit 31 ya bit 62 set wali value, aur 31 ya 63 ka shift. Poochhe jaane se pehle inke naam lena dikhata hai ki tum jaante ho bit code kahan tootta hai.

Neeche ke model jawab utne lambe hain jitna interviewer expect karta hai.
