Do picker ek grid me saath-saath neeche utarte hain; batao wo zyada se zyada kitni sem tod sakte hain.

Khet me `n` rows aur `m` columns hain. Upar wali row se neeche wali row tak, row dar row, todai hoti hai. Har row me har picker ek column me khada hota hai aur wahan ki sem todta hai.

- Agar baayan picker column `a` me aur daayan column `b` me hai, to har row me **`low ≤ b - a ≤ high`** hona chahiye.
- Pehli row me wo koi bhi columns chun sakte hain.
- Ek row se agli me har picker zyada se zyada ek column left ya right jaata hai, ya wahin rehta hai.

**Dono milkar zyada se zyada kitni sem tod sakte hain, return karo.** Agar koi column ki jodi is rule me fit nahi hoti, to `-1` print karo.

Function `bestHarvest(beans, low, high)` likho (Python aur C me: `best_harvest`) jo ye lautaye.
