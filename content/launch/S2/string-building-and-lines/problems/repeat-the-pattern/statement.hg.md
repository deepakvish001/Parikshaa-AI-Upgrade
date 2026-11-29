Diwali se pehle Sunrise School ka art club notice boards ke liye lambe paper borders banata hai. Border ek hi word ko baar-baar likhkar banta hai, do copies ke beech ek dash, jaise `diya-diya-diya-diya`.

Club captain Ishita ko `t` requests milti hain. Har request me ek word `w` aur ek number `k` hai: border me **`w` ki theek `k` copies** honi chahiye.

**Har request ke liye border print karo: `w` ki `k` copies, do copies ke beech ek `-`.** Shuru me koi dash nahi aur aakhir me bhi koi dash nahi. Agar `k` 1 hai, to border bas wahi word hai.

Function `repeatPattern(w, k)` likho. Ye border ek string ki tarah lautata hai. Iske aas-paas ka program requests padhta hai aur tumhara function jo lautata hai wo print karta hai, har line me ek border.

Kuch borders bahut lambe hain (ek line me `800000` tak characters ho sakte hain), isliye string C++ me `+=` se ya Java me `StringBuilder` se banao. Loop me `s = s + ...` likhne se har baar poori string copy hoti hai aur ye bahut dheema hai.
