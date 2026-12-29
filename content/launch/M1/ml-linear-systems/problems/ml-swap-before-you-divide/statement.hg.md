Linear equations ka square system solve karo, jisme kuch entries zero ya bahut chhoti hain.

`n` inks aur `n` sensors hain. Ink $j$ ki ek boond sensor $i$ ko $A_{ij}$ se badalti hai, aur sensor $i$ ko $b_i$ padhna hai:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

**`ink_amounts(A, b)` likho.** `A` `n × n` float array hai aur `b` lambai `n` ka 1-D float array.

**1-D array `x` return karo.** Entries negative ya fraction ho sakti hain.

- Har test me theek ek jawab hai.
- `A` ke kuch numbers zero hain aur kuch `1e-20` jitne chhote.
- Steps sahi order me hon to aam floats bhi bahut digits tak sahi jawab dete hain.

Ready NumPy solver allowed hai aur yahan pass hota hai. Phir bhi steps ek baar khud banao: agle problems me chahiye. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
