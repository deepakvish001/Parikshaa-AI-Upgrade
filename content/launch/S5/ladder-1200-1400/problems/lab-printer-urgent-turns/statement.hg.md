`n` print jobs line me intezaar kar rahe hain. Place `0` wala job sabse aage hai, aur job `i` ki **urgency** `u[i]` hai (bada number, zyada urgent).

Baar baar aage wala job lo:

- **line me abhi maujood** kisi job ki urgency **strictly zyada** ho, to aage wala job **peechhe** chala jaata hai;
- warna wo print ho kar line se nikal jaata hai.

Har print ek **turn** hai: pehle print hone wale ki turn `1`, agle ki `2`, aur aage isi tarah. Job ko peechhe bhejna turn nahi hai. Barabar urgency wale job ek doosre ko peechhe nahi bhejte.

**Har job ke liye print karo ki wo kis turn par chhapta hai.**

`printTurns(u)` function likho (Python aur C me: `print_turns`). `10^5` jobs ho sakte hain, aur line ko ek ek job ghumane me lagbhag `5 · 10^9` moves lag sakte hain, jo bahut slow hai.
