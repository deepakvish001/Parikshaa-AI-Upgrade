Tumhe `t` requests milti hain, har ek me word `w` aur number `k`. **Har ek ke liye `w` ki `k` copies print karo, do copies ke beech ek `-`**, jaise `diya-diya-diya-diya`. Shuru aur end me dash nahi. `k` 1 ho to sirf word.

Function `repeatPattern(w, k)` likho. Ye border ek string ki tarah lautata hai. Iske aas-paas ka program requests padhta hai aur tumhara function jo lautata hai wo print karta hai, har line me ek border.

Kuch borders bahut lambe hain (ek line me `800000` tak characters ho sakte hain), isliye string C++ me `+=` se ya Java me `StringBuilder` se banao. Loop me `s = s + ...` likhne se har baar poori string copy hoti hai aur ye bahut dheema hai.
