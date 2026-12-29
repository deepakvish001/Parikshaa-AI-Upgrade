Har bachche ke do papers ka sahi average lautao, jinke marks `uint8` me rakhe hain.

Array ka **dtype** batata hai ki har number kis tarah ke dabbe me hai. `uint8` dabbe me sirf 0 se 255 tak ke poore numbers aate hain. Jo result nahi aata uspar error nahi aata: wo 0 se phir shuru ho jaata hai, to 256 ban jaata hai 0, 257 ban jaata hai 1, aur aise hi aage.

Har paper 200 ka hai. Marks 180 aur 100 ka sahi total 280 hai, par `uint8` dabba 24 dikhata hai, kyunki $280 - 256 = 24$.

$$\text{average} = \frac{\text{first} + \text{second}}{2}$$

**`average_marks(first, second)` likho.** Dono same lambai ke `uint8` dtype wale 1-D arrays hain.

**Har bachche ke sahi average wala array return karo.** Aadhe bhi gine jaate hain: 71 aur 80 ka `75.5`. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
