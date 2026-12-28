Ek letter sorting office mein jagahon ke naam bina blank ke likhe aate hain. Uske paas `v` **pieces** (chhoti strings) ki list hai aur use pata hai ki har piece kitni baar use hota hai. Isse wo naam ko un pieces mein todna chahta hai jo saath mein sabse zyada mumkin hain.

Piece `k` ki probability $p_k$ hai. Split ke pieces ko independent maante hain, isliye split ki probability uske pieces ka product hai. Bahut saare chhote numbers ka product itna chhota ho jaata hai ki store nahi hota, isliye office logarithm rakhta hai, whole numbers mein:

$$s_k = \text{round}(1000 \cdot \ln p_k)$$

Split ka score uske pieces ke scores ka **sum** hai, aur sabse achha split wo hai jiska sum sabse bada ho. Saare scores 0 ya usse kam hain.

Split ko poora naam dhakna hai, order mein, bina gap aur bina overlap ke. Agar koi akela letter list mein ek letter wale piece ki tarah **nahi** hai, to wo letter akela **unknown** piece bhi ban sakta hai: uski id `-1` aur score `miss` hai. Aisa letter jahan bhi ho, wahan ye allowed hai, chahe lambe pieces bhi use dhakte hon. Jo letter list mein hai wo kabhi unknown nahi ho sakta.

Kai splits ka best score barabar ho sakta hai. Tab **sabse kam pieces** wala lo. Phir bhi kai bachen to baayein se compare karo: jahan pehli baar farq aaye, wahan **lambe** piece wala lo.

**`best_cut(name, pieces, scores, miss)` likho.** `name` string hai, `pieces` alag-alag strings ki list, `scores` shape `(v,)` ka 1-D integer array, `miss` ek whole number. `pieces[k]` ki id `k` hai. Best score aur ids ki list return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
