Ek forest guide gate se kai spots tak jaati hai. Har spot se aage zyada se zyada do trails jaati hain: ek **left** aur ek **right**.

Guide notes aise likhti hai. Spot par pahunchte hi wo `1` likhti hai. Phir left trail ke baare me sab kuch likhti hai, aur uske baad right trail ke baare me sab kuch. Jo trail hai hi nahi, uske liye bas ek `0` likhti hai. Spots ko `1, 2, 3, ...` number usi order me milta hai jisme unka `1` likha jaata hai.

**Har spot ke liye batao ki uski trail kis spot se shuru hoti hai (uska parent).** Spot `1` ka koi parent nahi, isliye uska jawab `0` hai.

Function `spotParents(notes)` likho (Python aur C me: `spot_parents`) jo spots `1, 2, ..., n` ke parents lautaye.
