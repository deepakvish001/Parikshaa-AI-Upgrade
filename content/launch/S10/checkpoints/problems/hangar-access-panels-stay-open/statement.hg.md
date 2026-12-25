Hangar me khade aircraft ke `n` checks karne hain. Ek engineer unhe ek-ek karke, bina ruke, kisi bhi order me karti hai. Check `i` me `d[i]` minute lagte hain.

Aircraft me `m` access panels hain. Panel `j` kuch tay checks ke liye khula hona chahiye. Use in checks me se **pehle** wale ke shuru hone se theek pehle khola jaata hai aur **aakhri** wale ke khatam hote hi band kiya jaata hai. Beech me wo **khula hi rehta hai**, un checks ke dauraan bhi jinhe uski zarurat nahi. Panel har khule minute ka `weight[j]` unit dhool aur nami ka nuksaan deta hai. Kholne aur band karne me time nahi lagta.

**Checks ka aisa order chuno ki saare panels ka total nuksaan sabse kam ho, aur wo nuksaan batao.**

Function `openCost(d, weight, checks)` likho (Python aur C me: `open_cost`), jahan `checks[j]` un checks ki list hai jinhe panel `j` chahiye, number `1` se.
