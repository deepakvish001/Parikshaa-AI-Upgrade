Trails ke binary tree ke notes se har spot ka parent batao.

Har spot se aage zyada se zyada ek **left** aur ek **right** trail hai. Notes aise likhe hain:

- Spot par pahunchte hi wo `1` likhti hai.
- Phir left trail ke baare me sab, aur uske baad right trail ke baare me sab.
- Jo trail hai hi nahi uske liye bas ek `0`.

Spots ko `1, 2, 3, ...` number usi order me milta hai jisme unka `1` likha jaata hai.

**Har spot ke liye wo spot batao jahan se uski trail shuru hoti hai.** Spot `1` ka koi parent nahi, to uska jawab `0` hai.

Function `spotParents(notes)` likho (Python aur C me: `spot_parents`) jo spots `1, 2, ..., n` ke parents lautaye.
