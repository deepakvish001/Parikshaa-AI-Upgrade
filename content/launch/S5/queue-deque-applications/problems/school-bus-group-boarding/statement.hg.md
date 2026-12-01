Lonavala ki class picnic ke liye Pune ke ek school ke students doston ke groups me ek line me khade hain. Group kabhi nahi bat-ta: ya to uske saare students ek hi bus me chadhte hain, ya koi nahi. Buses ek-ek karke aati hain.

Jab `c` seats wali bus aati hai, groups **line ke aage se** chadhte hain, ek samay me ek group, jab tak poora aage wala group abhi khaali seats me fit hota hai. Jaise hi aage wala group fit nahi hota, bus chali jaati hai. Koi group apne aage wale group se aage nahi kood sakta, bhale hi wo fit ho jaata.

**Har bus ke liye print karo ki usme kitne students chadhe. Aakhri bus ke baad print karo ki kitne groups ab bhi intezaar kar rahe hain.**

Line ko group sizes ki queue ki tarah rakho aur do functions likho:

- `boardBus(c)` groups ko `c` seats wali bus me chadhata hai aur chadhe students ki ginti lautata hai;
- `groupsLeft()` line me bache groups ki ginti lautata hai.

Python aur C me naam `board_bus` aur `groups_left` hain. Ek bus `2^31` se zyada students le ja sakti hai, isliye seats aur ginti ke liye 64-bit integers lo.
