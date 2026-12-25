Ek bus stand ticket chhapta hai. Wahi ticket object kabhi label banta hai, kabhi number, kabhi chhota tag.

**Class `Ticket` likho.** `new Ticket(code, paise)` mein do public fields hain, `code` aur `paise`. Fare `paise` baad mein badal sakta hai. Jab JavaScript ticket ko convert kare:

- **text** ki tarah (`${t}`, `String(t)`, `join`, aur `t.toString()` bhi): `CODE Rs R.PP`, jahan `R` poore rupaye hain aur `PP` paise ke do digits;
- **number** ki tarah (`+t`, `t - u`, `t < u`, `Math.max`): paise mein fare;
- jab **saaf ichha na ho** (`t + u`, `"bus " + t`): sirf `code`.

Class ke aas paas ka program likha hua hai.
