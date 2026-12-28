Ek photo printer `n` inks milata hai aur uske `n` light sensors print ko jaanchte hain. Ink $j$ ki ek boond sensor $i$ ki reading ko $A_{ij}$ badhati hai (negative number use ghatata hai). Achhe print ke liye sensor $i$ ki reading $b_i$ honi chahiye.

Boondein $x_j$ nikalo taaki har sensor sahi padhe:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i$$

**`ink_amounts(A, b)` likho.** `A` ek `n × n` float array hai aur `b` length `n` ka 1-D float array. 1-D array `x` return karo. Boondein negative ya fraction bhi ho sakti hain: negative ka matlab halka mix.

Har test mein theek ek jawab hai. `A` ke kuch numbers zero hain aur kuch `1e-20` jitne chhote: wo sensor us ink ko lagbhag dekhta hi nahi. Jawab khud tika hua hai: steps samajhdaari ke kram mein hon to aam floats use kaafi digits tak sahi dete hain.

Taiyaar solver bulane ke bajay steps khud banao: agle problems mein inki zaroorat hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
