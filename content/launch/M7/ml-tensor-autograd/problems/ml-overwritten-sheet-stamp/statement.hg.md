Memory bachane ke liye koi accounts book ke ek page ko **usi jagah** badal deta hai. Agar kisi operation ko wapas aate waqt purane numbers chahiye the, to uske baad ke saare slopes chupchaap galat ho jaate hain. Isliye har sheet ko ek **stamp** milta hai: ek counter jo 0 se shuru hota hai aur usi jagah hue har badlaav par 1 badhta hai.

Ek tape sheets banata hai, 0 se numbered (sab mein `n` numbers hain):

- `leaf` apne numbers ke saath, `add i j`, `mul i j`, `tanh i`, `exp i`: har ek cell by cell ek nayi sheet banata hai.
- `nudge i c`: sheet `i` ke har cell mein usi jagah number `c` jodta hai. Ye koi nayi sheet **nahi** banata aur ise number nahi milta. Slopes ko iske liye badalna nahi padta, kyunki constant jodne ka slope 1 hai.

Operation apne push ke liye kya rakhta hai, jaisa wo operation chalne ke waqt hai:

- `add` kuch nahi rakhta.
- `mul i j` dono inputs rakhta hai: input `i` ko slope guna `j` ki value milti hai, input `j` ko slope guna `i` ki value.
- `tanh` aur `exp` **apna hi result** $y$ rakhte hain: input ko slope guna $1 - y^2$ milta hai, ya slope guna $y$.

**`settle_or_stop(n, tape)` likho.** Aakhri bani sheet se settle karo, har cell mein slope 1. Sirf wo sheets hissa leti hain jinse aakhri sheet bani hai. Sheet number ke ghatte kram mein push karo. Har push se pehle, usne jo rakha tha uske stamps ko abhi ke stamps se milao. Pehle farq par ruko aur `("stale", k, i)` return karo: sheet `k` push karne wali thi aur use jo page chahiye, sheet `i`, wo badal chuka tha (`mul` mein dono badle hon to pehla input). Nudge tab bhi ginta hai jab wo 0 jode ya baad wala use wapas le le. Kuch stale na ho to tape ke kram mein saari leaves ke slopes ki list return karo; jo leaf hissa nahi leti uske slopes 0 hain.
