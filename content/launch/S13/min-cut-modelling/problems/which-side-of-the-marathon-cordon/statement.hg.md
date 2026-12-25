Marathon ke din police sheher ko do zones me baant-ti hai. Sheher me `n` junctions aur `m` one-way roads hain. Junction `1` race ki shuruaat hai aur hamesha **race zone** me hota hai. Junction `n` hospital hai aur hamesha **open zone** me hota hai. Baaki har junction do zones me se kisi ek me jaata hai, jaisa police chahe.

Jo road race zone ke junction se open zone ke junction ko jaati hai us par pehra lagta hai, aur road `i` ke pehre ka kharch `c` rupaye hai. Ek zone ke andar ki roads ka, aur open zone se race zone me jaane wali roads ka kuch nahi lagta.

Split **sabse sasta** tab hai jab kisi aur split ka total kharch usse kam na ho. Sabse saste splits kai ho sakte hain, aur police ne abhi tay nahi kiya ki kaunsa use hoga.

Ab dukaandaar `q` sawaal poochte hain. **Har sawaal `u v` ke liye saare sabse saste splits dekho aur batao ki junction `u` race zone me aur junction `v` open zone me kab hota hai:**

- `ALWAYS`: har sabse saste split me;
- `SOMETIMES`: kam se kam ek sabse saste split me, par har ek me nahi;
- `NEVER`: kisi bhi sabse saste split me nahi.

Dono baatein ek hi split me sach honi chahiye. Agar `u` aur `v` ek hi junction hain, to jawab `NEVER` hai.

Function `cordonQuestions(n, roads, questions)` likho (Python aur C me: `cordon_questions`) jo jawab kram se lautaye.
