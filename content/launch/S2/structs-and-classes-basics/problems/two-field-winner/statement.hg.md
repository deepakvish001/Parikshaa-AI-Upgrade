Mussoorie ka hill school ek Monsoon Hill Run karata hai. Upar jaate hue har runner checkpoints par stamps jama karta hai, aur har stamp ke points hote hain. Chotti par coach har runner ka **naam**, **points** aur seconds me **time** likhte hain.

Tumhe `n` runners milte hain. Har runner ek record hai jisme teen fields hain: naam, points aur time.

**Vijeta ka naam print karo.**

Vijeta aise tay hota hai:

- Jiske **sabse zyada points** hain, wo jeetta hai.
- Agar do ya zyada runners ke sabse zyada points barabar hon, to unme jiska **time sabse kam** hai wo jeetta hai.
- Agar ab bhi tie ho (same points aur same time), to jo runner input me **pehle** aata hai wo jeetta hai.

Har runner ko ek record ki tarah rakho: C++ me `struct Runner`, Java me `static class Runner`. Phir do functions likho:

- `beats(a, b)` do runners leta hai aur `true` lautata hai jab `a`, `b` se strictly behtar ho.
- `winnerIndex(runners)` runners ki list leta hai aur vijeta ka **index** lautata hai.

Starter code input ko list me pehle se padh leta hai, aur jo index tum lautaoge us runner ka naam print karta hai.
