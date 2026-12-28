Ek lab bus announcements ke chhote summary banati hai. Announcements ki lambai alag hoti hai, isliye chhote walon ko **padding** words se bhara jaata hai, jab tak batch mein sabki lambai `T` na ho jaaye.

**`attend` ko kya karna chahiye.** `scores` ki shape `(B, T, T)` hai: `scores[b, i, j]` batata hai ki announcement `b` ka word `i` word `j` ko kitna dekhna chahta hai. `real` ki shape `(B, T)` hai, asli word ke liye 1 aur padding ke liye 0; asli words pehle aate hain aur kam se kam ek hota hai. `values` ki shape `(B, T, D)` hai: har word ke `D` numbers.

Har announcement $b$ aur **har** jagah $i$ ke liye, padding wali jagah ke liye bhi, weights sirf asli words par softmax hain:

$$w_{b,i,j} = \frac{\exp(s_{b,i,j})}{\sum_{k\ \text{real}} \exp(s_{b,i,k})}$$

jab $j$ asli ho, aur theek 0 jab $j$ padding ho. Yahan $s$ matlab `scores`. Jawab ki shape `(B, T, D)` hai aur jagah $(b, i)$ par $\sum_j w_{b,i,j}\, v_{b,j}$ hota hai, jahan $v_{b,j}$ `values` mein word $j$ ke `D` numbers hain.

**Kya dikh raha hai.** Akela bheja gaya announcement sahi aata hai. Wahi announcement ek lambe wale ke saath batch mein alag aata hai. Kisi ne padding words ki values mein 500 likh diya, jisse kuch nahi badalna chahiye, aur asli words ke numbers uchhal gaye.

Program chalta hai. **Pata karo kya galat hai aur `attend(scores, real, values)` ko theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
