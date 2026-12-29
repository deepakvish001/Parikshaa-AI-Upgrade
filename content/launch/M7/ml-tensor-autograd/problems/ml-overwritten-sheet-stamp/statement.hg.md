Backward pass chalao, lekin ruk jao agar jo value use chahiye wo save hone ke baad **in place** badal di gayi. Har sheet ka ek **stamp** hai: 0 se shuru counter jo har in-place change par 1 badhta hai.

Tape sheets banati hai, 0 se numbered (sab mein `n` numbers):

- apne numbers wala `leaf`, `add i j`, `mul i j`, `tanh i`, `exp i`: har ek cell by cell ek nayi sheet banata hai.
- `nudge i c`: sheet `i` ke har cell mein `c` in place jodta hai. Ye **koi** nayi sheet nahi banata aur use number nahi milta. Iske liye slopes mein koi badlav nahi chahiye (constant jodne ka slope 1 hai).

Op apne push ke liye kya rakhta hai, jaisa wo op chalte waqt hai:

- `add` kuch nahi rakhta.
- `mul i j` dono inputs rakhta hai: `i` ko slope guna `j` ki value milti hai, `j` ko slope guna `i` ki value.
- `tanh` aur `exp` apna **khud ka result** $y$ rakhte hain: input ko slope guna $1 - y^2$, ya slope guna $y$ milta hai.

**`settle_or_stop(n, tape)` likho.** Aakhri bani sheet se shuru karo, har cell mein slope 1. Sirf wo sheets hissa leti hain jin par wo depend karti hai. Sheet numbers ke girte order mein push karo. Har push se pehle rakhi cheezon ke stamps ko abhi ke stamps se milao. Pehle farak par ruko aur `("stale", k, i)` return karo: sheet `k` push karne wali thi aur use chahiye wali sheet `i` badal chuki thi (`mul` mein dono badle hon to pehla input). Nudge tab bhi gina jaata hai jab wo 0 jode ya baad wala use wapas le. Kuch stale na ho to saare leaves ke slopes ki list, tape order mein, return karo; jo leaf hissa nahi leta uske slopes 0 hain.
