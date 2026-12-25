Hostel mess par students line mein khade hain. Warden kabhi kuch students ko sirf **dekhta** hai, aur kabhi unhe khana khane ke liye line se **nikalta** hai.

**Do functions likho.** `look(line, pos, k)` ek naya array return karta hai jisme positions `pos`, `pos + 1`, ... ke names hain, zyada se zyada `k`, aur `line` jaisi thi waisi rehti hai. `take(line, pos, k)` un names ko `line` mein se hi hata deta hai aur unhe usi order mein array mein return karta hai.

Positions `1` se shuru hoti hain. Line pehle khatam ho jaye to `k` se kam names milte hain. Agar `pos` end ke baad hai, to array khali hai aur kuch nahi badalta.

Functions ke aas paas ka program likha hua hai. Wo poore din ek hi array `line` rakhta hai aur har call ka result print karta hai, phir aakhri line.
