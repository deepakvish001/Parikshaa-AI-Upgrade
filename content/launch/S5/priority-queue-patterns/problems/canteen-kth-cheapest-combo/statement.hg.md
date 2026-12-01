Pune ke college canteen me naya combo board laga hai. Combo matlab **ek main dish aur ek drink**. `n` main dishes hain jinke daam `a[1..n]` hain aur `m` drinks jinke daam `b[1..m]`, sab paise me, aur ek combo ka daam `a[i] + b[j]` hai. Main dish aur drink ka har jodaa alag combo hai, to `n · m` combos hain, bhale hi kuch ka daam same ho.

Riya notice board ke liye ek "budget list" bana rahi hai: saare combos sabse saste se sabse mehenge tak. Same daam wale combos ek doosre ke paas, kisi bhi kram me. Aaj use us list se sirf ek number chahiye.

**List ke `k`-ve combo ka daam print karo**, jahan `k = 1` sabse sasta combo hai. Barabar daam alag-alag gine jaate hain: agar do combos 35 ke hain, to wo list me do jagah lete hain.

Menu canteen ke apne kram me chhape hain, daam se sorted nahi.

Function `kthCheapest(a, b, k)` likho (Python aur C me: `kth_cheapest`), jo wo daam lautata hai.

Ek daam 32-bit `int` me fit hota hai, par ek combo `3000000000` paise tak ka ho sakta hai, jo fit nahi hota: 64-bit number lo (C++ aur C me `long long`, Java me `long`).
