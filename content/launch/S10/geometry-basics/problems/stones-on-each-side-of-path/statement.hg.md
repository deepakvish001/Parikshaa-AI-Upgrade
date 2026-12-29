`q` lines me se har ek ke liye gino ki convex polygon ke kitne corners uske left me hain aur kitne right me.

Corners `n` lamp ke khambhe hain, **anticlockwise** kram me diye gaye. Raasta `j` points `A = (ax, ay)` aur `B = (bx, by)` se guzarti **poori anant line** hai. Left aur right `A` par khade hokar `B` ki taraf dekhne par tay hote hain.

**Har raaste ke liye strictly left aur strictly right wale khambhe gino.** Line ke bilkul upar wala khambha kisi taraf nahi gina jaata.

Function `countSides(x, y, ax, ay, bx, by)` likho (Python aur C me: `count_sides`). `2·q` numbers lautao: pehle raaste 1 ka left aur right, phir raaste 2 ka, aur aise hi.
