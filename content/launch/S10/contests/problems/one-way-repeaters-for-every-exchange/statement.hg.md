Root ki har choice ke liye sabse kam repeaters nikaalo jo saare towers cover karein.

- `n` towers `n - 1` links se jude hain, to kisi bhi do ke beech ek hi path hai.
- **Exchange** ek tower par hai. Signal sirf usse **door** ki taraf jaata hai, wapas uski taraf nahi.
- Exchange ka signal `R` links aage tak ke har tower tak pahunchta hai.
- Tower par laga **repeater** naya signal apne tower aur exchange se door wali taraf `R` links tak ke har tower ko bhejta hai.
- Tower cover hai agar exchange ya koi repeater use is tarah pahunche.

**`1` se `n` tak har exchange tower ke liye saare towers cover karne wale sabse kam repeaters batao.** Exchange repeater me nahi gina jaata.

Function `repeaterCounts(n, R, links)` likho (Python aur C me: `repeater_counts`) jo `n` jawab lautaye.
