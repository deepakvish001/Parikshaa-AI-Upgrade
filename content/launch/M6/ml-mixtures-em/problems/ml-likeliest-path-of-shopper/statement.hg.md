Ek supermarket mein `S` corners hain. Shopper har minute ek corner mein hoti hai, aur uska phone `M` beacons mein se ek ko sunta hai. Suna hua beacon aksar paas wale corner ka hota hai, isliye sirf readings se pata nahi chalta ki wo kahan thi.

Sabse likely path wo hai jiske chances ka product sabse bada hai. Dukaan har chance $p$ ko ek whole number ki tarah rakhti hai, uski **cost** $-1000 \log p$ round karke, aur `-1` ka matlab chance 0 hai. Isliye chances ka product ab costs ka sum hai, aur sabse likely path sabse sasta path hai:

$$\text{cost}(z) = \text{start}[z_1] + \text{see}[z_1][o_1] + \sum_{t=2}^{n} \left( \text{move}[z_{t-1}][z_t] + \text{see}[z_t][o_t] \right)$$

- `start[i]`: pehle minute corner `i` mein hone ki cost;
- `move[i][j]`: ek minute mein corner `i` se corner `j` jaane ki cost (`i = j` matlab wahin rukna);
- `see[i][b]`: corner `i` mein beacon `b` sunne ki cost;
- `heard`: `n` beacons $o_1 \ldots o_n$.

Jo path kahin bhi `-1` use karta hai, wo ho hi nahi sakta.

**`shopper_path(start, move, see, heard)` likho.** Arrays mein whole numbers hain, shapes `(S,)`, `(S, S)`, `(S, M)` aur `(n,)`. Sabse kam cost aur path return karo, path `n` corners ki list hai. Agar kai paths ki cost barabar ho, to wo return karo jo **dictionary order mein pehle** aata hai: pehle minute mein sabse chhota corner, phir doosre minute mein sabse chhota, aur aise hi aage. Agar koi path possible nahi hai, to `-1` aur khaali list return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
