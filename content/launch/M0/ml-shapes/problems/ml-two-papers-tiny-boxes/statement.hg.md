Ek school mein do papers hue, dono 200 marks ke. Memory bachane ke liye marks `uint8` dtype ke arrays mein rakhe hain.

Array ka **dtype** batata hai ki har number kis tarah ke dibbe mein rakha hai. `uint8` ka dibba bahut chhota hai: usme sirf 0 se 255 tak ke poore numbers aate hain. Result dibbe mein na aaye to NumPy koi error nahi deta. Wo phir 0 se shuru karta hai: 256 ban jaata hai 0, 257 ban jaata hai 1, aur aage bhi aise hi.

Ek bachche ke 180 aur 100 marks hain. Sahi total 280 hai, par `uint8` ka dibba 24 dikhayega, kyunki $280 - 256 = 24$.

Ek bachche ke do papers ka average hai

$$\text{average} = \frac{\text{first} + \text{second}}{2}$$

**`average_marks(first, second)` likho.** Dono `uint8` dtype ke 1-D arrays hain, lambai barabar. Har bachche ke sahi average ka array return karo. Aadha bhi gina jaata hai: 71 aur 80 se `75.5` aata hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
