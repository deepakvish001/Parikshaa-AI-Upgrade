Ek cinema andaza lagana chahta hai ki aane wale dinon mein kitne ticket bikenge. Saamne chaar simple rules hain. Sahi tarah chunne ke liye cinema samay mein peeche jaata hai: ek beeti shaam par khada hota hai, uske baad ka sab chhupa deta hai, andaza lagata hai, aur tabhi dekhta hai.

$x_0, \ldots, x_{n-1}$ har din ke ticket hain aur $m$ hafte ki lay ki lambai, `season`. Ek **round** din $e$ par khada hai: use sirf $x_0, \ldots, x_{e-1}$ pata hain aur wo `ahead` dinon $e, e+1, \ldots, e + \text{ahead} - 1$ ka andaza lagata hai. Rounds hain $e = \text{first},\ \text{first} + \text{stride},\ \text{first} + 2 \cdot \text{stride}, \ldots$ jab tak andaze wale saare din maujood hon, yaani $e + \text{ahead} \le n$.

**Chaar rules**, din $e + j$ ke liye, $j = 0, 1, \ldots$:

- rule 0, aakhri value: $x_{e-1}$
- rule 1, lay mein usi jagah ka sabse naya **pata** din: $x_{e - m + (j \bmod m)}$
- rule 2, saare pata dinon ka mean
- rule 3, pehle aur aakhri pata din se guzarti seedhi line: $x_{e-1} + (j + 1) \cdot \frac{x_{e-1} - x_0}{e - 1}$

**Ek round ka score.** 50 ticket ki galti chhote cinema ke liye badi hai aur bade ke liye chhoti. Isliye round ka mean absolute error ek scale se divide hota hai jo sirf pata dinon se aata hai:

$$q_e = \frac{1}{e - m} \sum_{t=m}^{e-1} |x_t - x_{t-m}|$$

$$\text{score} = \frac{1}{q_e} \cdot \frac{1}{\text{ahead}} \sum_{j=0}^{\text{ahead}-1} |x_{e+j} - \text{guess}_j|$$

Jis round mein $q_e = 0$ ho, use saare rules ke liye chhod do. Rule ka final score bache hue rounds par uske scores ka mean hai.

**`honest_test(tickets, season, first, ahead, stride)` likho.** `tickets` poore numbers ka 1-D array hai. Sabse achhe rule (sabse chhota final score) ka number aur chaaron final scores ka float array return karo. Jo score sabse chhote se zyada se zyada `1e-9` upar ho, wo uske barabar maana jaata hai; aise mein sabse chhota rule number jeetta hai. Agar koi round na bache, to `-1` aur chaar zero return karo. Input ko mat badalna.
