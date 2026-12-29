Phone ne jo beacons sune unse shopper ka `S` corners mein sabse mumkin raasta nikaalo; chances costs ke roop mein diye hain.

Har chance $p$ poore number ke **cost** $-1000 \log p$ (rounded) mein rakha hai; `-1` matlab chance 0. Sabse mumkin raasta sabse sasta hai:

$$\text{cost}(z) = \text{start}[z_1] + \text{see}[z_1][o_1] + \sum_{t=2}^{n} \left( \text{move}[z_{t-1}][z_t] + \text{see}[z_t][o_t] \right)$$

- `start[i]`: pehle minute corner `i` mein hone ka cost;
- `move[i][j]`: ek minute mein `i` se `j` jaane ka cost (`i = j` matlab wahin rehna);
- `see[i][b]`: corner `i` mein beacon `b` (`M` mein se) sunne ka cost;
- `heard`: `n` beacons $o_1 \ldots o_n$.

Jis raaste mein kahin bhi `-1` aaye wo ho hi nahi sakta.

**`shopper_path(start, move, see, heard)` likho.** Poore numbers, shapes `(S,)`, `(S, S)`, `(S, M)`, `(n,)`. **Sabse chhota cost aur raasta** (`n` corners ki list) **return karo**. Kai raaston ka cost same ho to **dictionary order mein pehla** do: pehle minute mein sabse chhota corner, phir doosre mein, aur aage. Koi raasta mumkin na ho to `-1` aur khaali list return karo. Inputs mat badalna.
