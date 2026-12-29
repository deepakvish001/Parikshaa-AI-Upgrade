Ek tray shuru me khaali hoti hai. Phir ek ke baad ek `q` entries hoti hain. Ye teen tarah ki hain:

- `1 a b w`: ek file tray me rakhi jaati hai. Uska claim `a` hazaar rupaye hai, wo `b` din se wait kar rahi hai, aur uski urgency `w` hai.
- `2 k`: jo file kind `1` ki `k`-vi entry se rakhi gayi thi (ginti 1 se), wo nikaal li jaati hai. Wo dobara kabhi wapas nahi aati.
- `3 A B`: un files ko dekho jo **abhi tray me** hain, jinka claim **zyada se zyada** `A` hai aur jo **kam se kam** `B` din se wait kar rahi hain. Unme sabse badi urgency kya hai, aur **kitni files ki wahi urgency hai**?

`b` wahi number hai jo file rakhte waqt likha gaya. Wo badhta nahi.

**Kind 3 ke har sawaal ka jawab do.** Function `urgentFiles(entries)` likho (Python aur C me: `urgent_files`) jo ye pairs kram se lautaye.
