Library ka helper har note ko numbers ki ek row, yaani **vector**, ki tarah rakhta hai. Sawaal bhi ek vector ban jaata hai. Do texts ek hi baat ke baare mein hain jab unke vectors ek hi disha mein hon. Vector kitna lamba hai, isse kuch pata nahi chalta: lamba note behtar note nahi hota.

Sawaal $a$ aur note $b$ ki closeness hai

$$\text{closeness}(a, b) = \frac{a \cdot b}{\|a\| \, \|b\|}$$

jahan $a \cdot b$ har jagah ke products ka sum hai, aur $\|a\|$ $a$ ki lambai hai, yaani uske squares ke sum ka square root. Agar $a$ ya $b$ mein sirf zero hon, to closeness `0` hai.

**`notes_same_way(notes, asks, k)` likho.** `notes` integer array hai, shape `(n, d)`, aur note `i` row `i` hai, ginti 0 se. `asks` integer array hai, shape `(q, d)`, har row ek sawaal. Har sawaal ke liye sabse zyada closeness wale `k` notes dhoondho, sabse bada pehle. **Compare karne se pehle har closeness ko 9 decimals tak round karo**; uske baad do barabar hon to chhote number wala note pehle aata hai. `(q, k)` shape ke do arrays return karo: notes ke numbers, aur unki closeness. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
