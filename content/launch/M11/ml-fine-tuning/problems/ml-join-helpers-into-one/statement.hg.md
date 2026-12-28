Ek help desk ne `K` helpers train kiye, har queue ke liye ek, aur sab ek hi base model se shuru hue. Ab use ek hi model chahiye jo sabka kaam kare, dobara training ke bina. Seedha average har helper ke badlaav ko kamzor kar deta hai, aur ulti disha wale badlaav ek doosre ko mita dete hain. Isliye desk unhe chaar steps mein jodti hai.

`base` mein base model ke `d` weights hain aur `helpers` ki shape `(K, d)` hai, har row mein ek helper. Saare weights whole numbers hain (asli weight ke hazaarwe hisse). `tickets[k]` batata hai ki helper $k$ kitne tickets par train hua, aur $T_k$ wahi number hai.

1. **Badlaav.** Jagah $j$ par helper $k$ ka badlaav $c_{k,j} = \text{helpers}_{k,j} - \text{base}_j$ hai.
2. **Trim.** Har helper apne sirf $\lceil d \cdot \text{keep} / 100 \rceil$ sabse badi absolute value wale badlaav rakhta hai; `keep` whole percent hai. Absolute values barabar hon to chhoti jagah $j$ pehle aati hai. Uske baaki saare badlaav 0 ho jaate hain.
3. **Vote.** Har jagah $j$ par jo bacha hai use tickets ke weight ke saath jodo: $v_j = \sum_k T_k \, c_{k,j}$. Us jagah ka jeetne wala paksh $v_j$ ka sign hai. Agar $v_j = 0$ hai, to koi nahi jeeta.
4. **Average.** $S_j$ wo helpers hain jinka jagah $j$ par bacha badlaav 0 nahi hai aur uska sign jeetne wala hai. Juda hua weight hai

$$\text{joined}_j = \text{base}_j + \text{scale} \cdot \frac{\sum_{k \in S_j} T_k \, c_{k,j}}{\sum_{k \in S_j} T_k}$$

Jis jagah koi nahi jeeta, wahan base weight hi rehta hai.

Ek jagah **disputed** hai agar trim ke baad wahan kam se kam ek helper ka badlaav 0 se upar aur kam se kam ek ka 0 se neeche ho.

**`join_helpers(base, helpers, tickets, keep, scale)` likho.** `d` jude hue weights aur disputed jagahon ki ginti return karo. Inputs ko mat badalna.
