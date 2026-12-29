Us attention function mein **bug dhoondho** jise **padding** (filler words jo batch ke saare texts ko same length `T` dete hain) ignore karni chahiye.

`scores` ka shape `(B, T, T)` hai: `scores[b, i, j]` batata hai ki text `b` ka word `i`, word `j` ko kitna dekhna chahta hai. `real` ka shape `(B, T)` hai, asli word ke liye 1 aur padding ke liye 0; asli words pehle aate hain aur kam se kam ek hai. `values` ka shape `(B, T, D)` hai.

**`attend` ko** aise kaam karna chahiye. Har text $b$ aur **har** jagah $i$ ke liye, padding jagah bhi, weights sirf asli words par softmax hain:

$$w_{b,i,j} = \frac{\exp(s_{b,i,j})}{\sum_{k\ \text{real}} \exp(s_{b,i,k})}$$

asli $j$ ke liye, aur padding $j$ ke liye bilkul 0. Yahan $s$ `scores` hai. Jawab ka shape `(B, T, D)` hai aur $(b, i)$ par $\sum_j w_{b,i,j}\, v_{b,j}$ hai, jahan $v_{b,j}$ `values` mein word $j$ ke `D` numbers hain.

**Kya dikhta hai.** Akela bheja text sahi aata hai. Lambe text wale batch mein alag aata hai. Padding words ki values mein 500 likha, jisse kuch nahi badalna chahiye, to asli words ke numbers uchhal gaye.

**Dhoondho kya galat hai aur `attend(scores, real, values)` theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
