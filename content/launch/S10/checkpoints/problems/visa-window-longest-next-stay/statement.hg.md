Passport counter par ek officer visa ka rule check karta hai. Din `1, 2, 3, ...` number se chalte hain. Rule hai: **koi bhi din lo, pichhle `w` din dekho (wo din shaamil), aur un me se zyada se zyada `l` din visitor desh me raha ho.**

Ek visitor ki `n` purani visits hain. Visit `i` me `a_i` se `b_i` tak har din shaamil tha, dono shaamil. Visits kram me di hain aur kabhi overlap nahi karti.

Visitor `q` alag-alag sawaal poochhta hai: "Agar main din `s` par wapas aaun, to lagataar kitne din ruk sakta hoon?" Us stay ka har din, din `s` se aage, rule maanna chahiye. Din `s` aakhri purani visit ke baad hai. Sawaal ek doosre par asar nahi daalte.

**Har sawaal ke liye sabse lambi allowed stay print karo. Agar visitor din `s` bhi desh me nahi bita sakta, to 0 print karo.**

Function `longestStays(first, last, w, l, starts)` likho (Python aur C me: `longest_stays`).
