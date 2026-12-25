Ek gaon ka post office chitthiyan bags mein bharta hai. Har bag mein zyaada se zyaada `room` chitthiyan aati hain. Nayi chitthi aakhri bag mein jaati hai; wo bag bhara ho, ya koi bag na ho, to naya bag shuru hota hai.

Clerks office ki har chitthi ka pointer rakhte hain, isliye **jo chitthi bag mein aa chuki hai wo kabhi copy ya move nahi honi chahiye**. Type `Letter` har copy aur har move ginta hai.

**Class `PostOffice` likho**, jisme ye hon:

- `PostOffice(int room)`
- `Letter* add(int stamp)`: is stamp wali nayi `Letter` office mein daalta hai aur uska address return karta hai. Use banane mein koi `Letter` copy ya move nahi honi chahiye, nayi wali bhi nahi.
- `void takeLast()`: sabse nayi chitthi hatata hai. Jo bag khali ho jaaye use phenk diya jaata hai. Koi chitthi na ho to kuch mat karo.
- `int stampAt(int b, int k) const`: bag `b` ki chitthi `k` ka stamp, dono ki ginti `1` se, ya `-1` agar aisi chitthi nahi hai.
- `int bagCount() const`: bags ki ginti.

Class ke aas paas ka program likha hua hai. Ant mein wo clerks ke pointers se saare stamps jodta hai, par sirf tab jab kuch copy ya move na hua ho.
