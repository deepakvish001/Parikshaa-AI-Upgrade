Give aur return events ke saath bags ki line (aage se peeche) sambhalo, aur aakhri line print karo. Ek student ka line me zyada se zyada ek bag hota hai.

- `1 s c`: student `s` `c` kapde deta hai. Bag nahi hai to `c` kapdon wala naya bag sabse **peeche** judta hai. Bag hai to kapde usi me jaate hain aur wo apni jagah rehta hai. Phir, agar bag me ab `limit` se **zyada** kapde hain, to wo sabse peeche chala jaata hai. Ye **har** us give ke baad hota hai jiske baad bag limit se upar ho.
- `2 s c`: washer student `s` ke `c` kapde lautata hai. Wo bag se nikalte hain aur bag apni jagah rehta hai. Bag me `0` ya kam kapde bachein to wo line se hat jaata hai. Student ka bag na ho to kuch nahi hota.

**Saare events ke baad line print karo, aage se peeche.**

Function `laundryLine(limit, events)` likho (Python me: `laundry_line`) jo har bag ka student aur uske kapde kram se lautaye.
