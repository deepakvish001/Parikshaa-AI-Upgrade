Tumhe `t` sawaal milte hain, har ek me ek **code** aur number `k`. Code me letter ke baad likha hota hai us rang (letter) ke kitne dhaage aate hain: `r3g2b1` matlab `r` ke 3 dhaage, phir `g` ke 2, phir `b` ka 1: `rrrggb`. Dhaage 1 se gine jaate hain. **Har sawaal ke liye dhaage `k` ka letter print karo.**

Numbers bahut bade ho sakte hain: `a1000000000` jaisa ek hi pair ek arab dhaagon ke barabar hai, aur code me aise kai pairs ho sakte hain.

Function `kthChar(s, k)` likho. Ise code aur `k` milte hain aur ye letter lautata hai. Iske aas-paas ka program sawaal padhta hai aur tumhara function jo lautaye wo print karta hai.

Lambe word me `10^14` letters tak ho sakte hain, to use kabhi likha nahi ja sakta: code ko **khole bina** letter dhoondho. `k` aur chalte totals 32-bit `int` me nahi aate; C++ me `long long` aur Java me `long` use karo. `k` hamesha 1 aur dhaagon ki kul ginti ke beech hai, to hamesha jawab hai.
