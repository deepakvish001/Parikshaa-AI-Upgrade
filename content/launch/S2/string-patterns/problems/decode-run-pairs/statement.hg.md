Surat ki ek fabric mill me ek machine rang ki dhaariyon wale kapde ke bahut lambe rolls chhaapti hai. Har rang ka ek letter hai. Roll ka order ek **code** ki tarah likha jaata hai: ek letter, phir us rang ke kitne dhaage aage aate hain. `r3g2b1` ka matlab `r` ke 3 dhaage, phir `g` ke 2, phir `b` ka 1: `rrrggb`.

Numbers bahut bade ho sakte hain. `a1000000000` jaisa ek joda ek arab dhaagon ke liye khada hai, aur ek roll me aise kai jode ho sakte hain.

Quality checker Ramesh har roll par ek dhaaga number `k` chunte hain aur poochhte hain: **dhaaga `k` kis rang ka hai?** Dhaage 1 se gine jaate hain.

Tumhe `t` sawaal milte hain. Har ek me ek code aur ek number `k` hai. **Har sawaal ke liye dhaage `k` ka letter print karo.**

Function `kthChar(s, k)` likho. Ise code aur `k` milte hain aur ye letter lautata hai. Iske aas-paas ka program sawaal padhta hai aur tumhara function jo lautaye wo print karta hai.

Lambe word me `10^14` letters tak ho sakte hain, to use kabhi likha nahi ja sakta: code ko **khole bina** letter dhoondho. `k` aur chalte totals 32-bit `int` me nahi aate; C++ me `long long` aur Java me `long` use karo. `k` hamesha 1 aur dhaagon ki kul ginti ke beech hai, to hamesha jawab hai.
