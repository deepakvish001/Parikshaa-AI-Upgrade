Ek gaon ki kabaddi league mein har match home team ki taraf se likha jaata hai, do poore numbers ke saath: use guests se kitne **zyada** practice din mile, aur uski team kitne kilo **zyada** bhaari hai. Dono negative ho sakte hain. Teesra number 1 hai jab home team jeeti aur 0 jab haari.

Model ke do weights $w = (w_1, w_2)$ hain aur **koi base nahi**, kyunki do barabar teams ke chances barabar hone chahiye. Numbers $x = (x_1, x_2)$ wale match mein home team ke jeetne ka chance $\frac{1}{1 + e^{-(w_1 x_1 + w_2 x_2)}}$ hai. $w$ ka loss saare matches par $-\log$ ka sum hai, us chance ka jo sach mein hui baat ko diya gaya (natural logarithm):

$$L(w) = \sum_{\text{jeete}} \log(1 + e^{-(w \cdot x)}) + \sum_{\text{haare}} \log(1 + e^{w \cdot x})$$

League ka program sabse kam loss wala $w$ dhoondta hai. Kuch leagues mein uske weights thode rounds ke baad theher jaate hain. Kuch mein wo badhte hi jaate hain, aur loss phir bhi dheere dheere girta rehta hai. **Bilkul pakka** batao ki kaunsi baat hai:

- `one`: sabse kam loss wala $w$ bilkul ek hai.
- `many`: ek se zyada $w$ sabse kam loss tak pahunchte hain.
- `never`: koi $w$ sabse kam loss tak nahi pahunchta. Har $w$ se behtar koi doosra $w$ hai.

Teeno haalaton mein **floor** bhi nikaalo: wo sabse bada number jisse neeche $L(w)$ kabhi nahi jaata. `one` aur `many` mein ye khud sabse kam loss hai. `never` mein loss iske jitna chaaho utna paas aata hai, par wahan pahunchta nahi.

**`settle(D, won)` likho.** `D` shape `(n, 2)` ka integer array hai aur `won` ka shape `(n,)` hai, usmein 0 aur 1 hain. Word aur floor return karo. Inputs ko mat badalna.

Starter mein ek taiyaar function `lowest_loss(U)` hai. `U` ek **float** array hai jismein ek ya do columns hain, har match ki ek row $u$. Wo rows par $\log(1 + e^{-(u \cdot w)})$ ke sum ki sabse kam value return karta hai. Wo **sirf** tab sahi hai jab in rows aur columns ke liye bilkul ek best $w$ ho; nahi to wo galat number de sakta hai ya error se ruk sakta hai.

Tests mein aisi leagues hain jinmein ek number mein sirf ek unit ka farq word badal deta hai.
