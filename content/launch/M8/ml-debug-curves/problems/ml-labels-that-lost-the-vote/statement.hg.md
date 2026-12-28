Volunteers ne `n` photos mein se har ek ke street sign ka naam likha. Kuch naam galat hain. Ek model, jisne us photo par kabhi training nahi ki, use `K` classes mein se har ek ka chance deta hai, aur ek tool un photos ki list banata hai jinka label galat lagta hai.

**`find_suspects(P, y)` ko kya karna chahiye.** `P` ka shape `(n, K)` hai: hazaarve hisse mein poore numbers, har row ka sum 1000. `y[i]` photo $i$ ka **diya hua label** hai. Photos aur classes 0 se gine jaate hain.

**1.** Class $c$ ki ek line $t_c$ hai: un $n_c$ photos par $P_{i,c}$ ka mean jinka diya hua label $c$ hai.

$$t_c = \frac{1}{n_c} \sum_{i:\ y_i = c} P_{i,c}$$

**2.** Jo class kisi photo ka diya hua label nahi hai, uski koi line nahi hai aur wo kabhi suggest nahi hoti.

**3.** Photo $i$ ke liye class $c$ **rival** hai jab uski line ho, $P_{i,c} \ge t_c$ ho aur $P_{i,c} > P_{i,y_i}$ ho.

**4.** Jis photo ka kam se kam ek rival ho wo **suspect** hai. Uska suggestion sabse bade chance wala rival hai; tie par chhoti class. Uska gap hai wo chance minus $P_{i,y_i}$.

**5.** Har suspect ke liye ek row `(photo, suggestion, gap)` return karo, sabse bada gap pehle; barabar gap par chhota photo pehle.

**Kya dikhta hai.** List bahut chhoti hai. Jin photos ko insaan turant galat kehta hai wo gayab hain, sabse zyada tab jab sahi class aisi ho jisme model kabhi bahut sure nahi hota. Aur kabhi kabhi tool aisi class suggest karta hai jise kisi ne kabhi label mein likha hi nahi. Ek saathi ne ek repair kiya to gayab photos laut aaye, par ajeeb suggestions bane rahe.

Program chalta hai. **Jo bhi galat hai sab dhoondho aur `find_suspects` ko theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
