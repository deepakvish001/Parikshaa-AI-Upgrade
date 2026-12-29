Har bag ke liye sabse pehli aur sabse aakhri exit reading batao jo uski ho sakti hai.

- Entry seconds `in[1] < in[2] < ... < in[n]` aur exit seconds `out[1] < out[2] < ... < out[n]` likhe hain, bina tag ke.
- Bags ek doosre se aage nikal sakte hain, par har ek **kam se kam `a` aur zyada se zyada `b` seconds** rehta hai.
- **Explanation** har entry ko apni exit reading deta hai (har ek ek baar), har rukna `a` se `b` seconds.

**Har entry `i` ke liye sabse chhota aur sabse bada index `j` batao jahan koi explanation `i` ko `out[j]` de.** Koi explanation na ho to sirf `-1`.

Function `possibleReadings(n, a, b, in, out)` likho (Python aur C me: `possible_readings`). Indexes ki do lists lautaye, ya batao koi explanation nahi.
