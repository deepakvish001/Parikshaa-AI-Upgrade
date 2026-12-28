Ek cab app apne chat helper ko aise sawaalon se test karta hai jinke sahi jawab pata hain. Helper jawab ko shayad hi kabhi bilkul usi tarah likhta hai: `The cab is at Gate-4!` aur `gate 4` ek hi baat kehte hain. Isliye har reply pehle **saaf** kiya jaata hai, phir do tarah se marks milte hain, ek sakht aur ek naram.

Text ko saaf karne par words ki list milti hai:

- har letter ko chhota karo;
- jo character `a` se `z` ya `0` se `9` mein nahi hai, use ek **space** bana do;
- spaces par todo;
- jo words `fillers` mein hain unhe hata do.

Ek sawaal ke kai sahi jawab ho sakte hain. Saaf karne ke baad,

- **sakht mark** 1 hai jab reply mein kam se kam ek sahi jawab wale hi words **usi kram mein** hon, warna 0;
- **naram mark** sirf ye dekhta hai ki kaunse words common hain, unka kram nahi. Ek sahi jawab ke liye $c$ common words ki ginti hai. Jo word ek text mein 2 baar aur doosre mein 3 baar aaye, wo 2 baar common hai. Reply mein $a$ words aur sahi jawab mein $b$ words hon to,

$$P = \frac{c}{a} \qquad R = \frac{c}{b} \qquad F = \frac{2 \cdot P \cdot R}{P + R}$$

Agar dono texts mein koi word na bache, to $F = 1$. Baaki kisi bhi case mein koi word common na ho, to $F = 0$. Naram mark saare sahi jawabon mein **sabse bada** $F$ hai.

**`grade(reply, rights, fillers)` likho.** `reply` ek string hai, `rights` strings ki list aur `fillers` chhote letters wale words ka set. Sakht mark aur naram mark return karo.

Function ke aas paas ka program sawaal padhta hai, har ek ke dono marks print karta hai aur phir dono ke average.
