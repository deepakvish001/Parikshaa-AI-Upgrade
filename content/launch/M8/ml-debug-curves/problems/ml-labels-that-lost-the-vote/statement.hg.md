Us tool mein **bugs dhoondho** jo aise model ke chances se, jisne un photos par train nahi kiya, galat label wali photos list karta hai.

**`find_suspects(P, y)` ko aise kaam karna chahiye.** `P` ka shape `(n, K)` hai: thousandths mein whole numbers, har row ka sum 1000. `y[i]` photo $i$ ka **diya hua label** hai. Photos aur classes 0 se gine jaate hain.

**1.** Class $c$ ki ek line $t_c$ hai: un $n_c$ photos par $P_{i,c}$ ka mean jinka diya label $c$ hai.

$$t_c = \frac{1}{n_c} \sum_{i:\ y_i = c} P_{i,c}$$

**2.** Jo class kisi photo ka diya label nahi, uski line nahi hai aur wo kabhi suggest nahi hoti.

**3.** Photo $i$ ke liye class $c$ **rival** hai jab uski line ho, $P_{i,c} \ge t_c$ aur $P_{i,c} > P_{i,y_i}$ ho.

**4.** Kam se kam ek rival wali photo **suspect** hai. Uska suggestion sabse bade chance wala rival hai; tie mein chhoti class. Uska gap wo chance minus $P_{i,y_i}$ hai.

**5.** Har suspect ki ek row `(photo, suggestion, gap)` return karo, sabse bada gap pehle; barabar gaps mein chhoti photo pehle.

**Kya dikhta hai.** List bahut chhoti hai. Saaf galat photos gayab hain, khaaskar jab sahi class aisi ho jis par model kabhi zyada pakka nahi. Kabhi tool aisi class suggest karta hai jo kisi ne label ki tarah use nahi ki. Ek repair se gayab photos wapas aayin, lekin ajeeb suggestions rahe.

**Jo bhi galat hai dhoondho aur `find_suspects` theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
