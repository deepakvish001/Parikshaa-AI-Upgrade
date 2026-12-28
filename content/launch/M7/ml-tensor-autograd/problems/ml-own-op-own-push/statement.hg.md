Jo engine plus, times aur `exp` jaanta hai wo lagbhag sab kuch bana sakta hai, par kuch cheezein bigad kar nikalti hain. Unke liye hum use **ek apna op, apne push ke saath** dete hain. Yahan aise do hain.

Hamara chhota engine har array ko ek `Sheet` mein rakhta hai jisme `value`, usi shape ka `slope`, uske `parents`, aur ek `push` hai jo parents mein slopes jodta hai. Ek taiyaar method madad karta hai: `sheet.own(result, back)` nayi `Sheet` return karta hai jiski value `result` hai; push mein wo nayi sheet ke slope ke saath `back(slope)` bulata hai aur jo wapas aaye, `sheet` ke shape ka array, use `sheet.slope` mein jodta hai.

Yahan saari sheets ke do axes hain. **Do functions likho, har ek nayi `Sheet` return kare.**

1. `soft_top(sheet)`, har row $x$ ka smooth maximum:

$$\text{out} = \log \sum_j \exp(x_j)$$

Log natural log hai, aur result mein ek column rehta hai. Push ko iska asli derivative hi lena hai, par `1000` ya `-1000` jaisi values par kadam kadam `exp` aur `log` infinity ya minus infinity dete hain. Tumhara wahan bhi sahi hona chahiye.

2. `snap(sheet, step, lo, hi)` har number ko ek mote grid par rakhta hai, jaise chhote devices unhe store karte hain:

$$\text{out} = \min(hi, \max(lo, step \cdot \lfloor x / step + 0.5 \rfloor))$$

Iska asli slope lagbhag har jagah 0 hai, isliye isse pehle ka kuch bhi kabhi nahi seekhta. Push ko iske badle **dikhawa** karna hai: jahan `lo ≤ x ≤ hi` ho, `x` snap se pehle ka number, wahan slope bina badle guzarta hai; baaki jagah 0.

Program in dono aur taiyaar ops se ek graph banata hai, aakhri sheet ke har number par slope 1 rakhta hai aur leaves ke slopes print karta hai. `value` ko mat badalna.
