Do program ek hi parking photo dekhte hain aur dono cars ke chaaron taraf boxes banate hain. Unki tulna ke liye boxes ke har jode ke do scores chahiye.

Box `x1, y1, x2, y2` hai, jahan `x1 <= x2` aur `y1 <= y2`. Uska area $(x_2 - x_1) \cdot (y_2 - y_1)$ hai. Ek jode ke liye maano ki

- $I$ wo area hai jo dono boxes ke andar hai, aur 0 agar wo milte hi nahi
- $U$ wo area hai jise kam se kam ek box dhakta hai: dono area ka jod, minus $I$
- $E$ us sabse chhote seedhe box ka area hai jismein dono boxes aa jaate hain

Pehla score overlap hai. Doosra score dono ke aas paas wale box ka khaali hissa bhi ghata deta hai, isliye boxes na milein tab bhi wo badalta hai:

$$\text{IoU} = \frac{I}{U}, \quad \quad \text{GIoU} = \text{IoU} - \frac{E - U}{E}$$

Agar $U = 0$ hai to IoU 0 hai. Agar $E = 0$ hai to GIoU, IoU ke barabar hai.

**`overlap_tables(a, b)` likho.** `a` ek `(n, 4)` float array hai aur `b` ek `(m, 4)` float array. Do `(n, m)` arrays return karo, pehle IoU aur phir GIoU. Row `i`, column `j` ka jawab `a` ke box `i` aur `b` ke box `j` ka hai. Kisi box ka area 0 ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
