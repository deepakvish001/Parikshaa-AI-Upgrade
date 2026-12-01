Bhopal Junction par enquiry board pichhli announce hui trains ke numbers yaad rakhta hai. Uski memory me theek `n` slots hain, ek ring ki tarah lage hue. Jab memory bhari ho aur nayi train announce ho, to board **sabse purana** number bhool jaata hai taaki naye ke liye jagah bane. Station staff board ko do tarah ki requests bhi bhejte hain.

`q` commands hain, har line par ek:

- `A x`: train `x` announce hui. `x` ko sabse naye number ki tarah rakho. Agar pehle se `n` numbers rakhe hain, to sabse purana overwrite hokar kho jaata hai.
- `D`: sabse purana rakha hua number hata do. Jawab wahi number hai, ya `EMPTY` agar kuch nahi rakha.
- `G k`: `k`-th sabse purana rakha hua number dekho, bina hataye (`k = 1` sabse purana hai). Jawab wahi number hai, ya `NONE` agar `k` se kam numbers rakhe hain.

**Commands ko kram se chalao aur har `D` aur `G` ka jawab apni line par print karo. Aakhir me saare rakhe hue numbers sabse purane se sabse naye tak ek line me print karo, ya `EMPTY` agar kuch nahi rakha.**

Memory khud ek circular buffer ki tarah banao: `n` size ka ek array `slots`, sabse purane number ka slot `front`, aur rakhe hue numbers ki ginti `count`. Teen functions likho:

- `addNumber(x)` `x` ko rakhta hai, aur memory bhari ho to sabse purane number ko overwrite karta hai;
- `dropOldest()` sabse purana number hata kar lautata hai, ya kuch na rakha ho to `-1` lautata hai;
- `kthOldest(k)` `k`-th sabse purana number lautata hai, ya `k` se kam rakhe hon to `-1`.

Python aur C me naam `add_number`, `drop_oldest` aur `kth_oldest` hain. Train numbers kam se kam 1 hote hain, isliye `-1` kabhi asli number nahi ho sakta. Har command `O(1)` time le: array ko khiskao mat.
