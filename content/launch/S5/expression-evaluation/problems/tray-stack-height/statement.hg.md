School fest ke hisaab ke liye commerce teacher Fernandes ma'am ek purana pocket calculator use karti hain jo **postfix** me kaam karta hai. Ye values ko **slots** ki ek column me rakhta hai, ek stack ki tarah: nayi value top par jaati hai, aur operator values top se leta hai.

Calculator ka program characters ki ek line hai:

- ek lowercase letter ek value hai (ek stall ka total): wo top par ek naye slot me rakhi jaati hai;
- `+`, `-`, `*`, `/` me se har ek top ki do values leta hai aur ek result wapas rakhta hai, to stack ek slot chhota ho jaata hai.

Program **valid** hai agar har operator ko aate waqt kam se kam 2 values milti hain, aur end me theek 1 value bachti hai. Jaise `ab+c*` valid hai, par `a+b` nahi (`+` ko sirf ek value milti hai) aur `ab` bhi nahi (do values bachti hain).

Calculator me bas kuch hi slots hain, to ma'am jaanna chahti hain ki har program ko kitne slots chahiye. **Har line ke liye program chalte waqt ek hi pal me stack par sabse zyada kitni values hoti hain, wo print karo, ya `INVALID` agar program valid nahi hai.**

Ek function `slotsNeeded(s)` likho (Python aur C me: `slots_needed`) jo wo number lautaye, ya valid na hone wale program ke liye `-1`.
