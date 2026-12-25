Coal mine se wagons ki train me nikalta hai. Yard master **plans** likhta hai: plan front se back tak wagons ki ek row hai. Plan `0` khaali train hai.

Har order ek purana plan `p` leta hai aur usse ek naya plan banata hai. Naye plan ko agla khaali number milta hai: pehla naya plan `1`, phir `2`, aur aise hi aage. Purana plan waisa hi rehta hai aur dobara use ho sakta hai.

- `1 p x`: front par `x` kg ka wagon jodo.
- `2 p x`: back par `x` kg ka wagon jodo.
- `3 p`: front wala wagon hatao.
- `4 p`: back wala wagon hatao.
- `5 p`: train ko ghuma do, yaani wagons ka order ulta ho jaata hai.

Orders ke beech me sawaal hain. Sawaal se koi naya plan nahi banta.

- `6 p w`: lift kul `w` kg utha sakti hai. Plan `p` ke wagons ek ek karke usme jaate hain, hamesha bache hue me sabse halka wagon, jab tak agla wagon load ko `w` se zyada na kar de. Kitne wagons upar jaate hain?

**Har sawaal ka jawab do.** Sawaal kuch nahi badalta: plan ke saare wagons wahi rehte hain.

Function `answerCage(kind, plan, value)` likho (Python aur C me: `answer_cage`) jo jawab lautaye. `value` me `x` ya `w` hai, aur kind `3`, `4` aur `5` ke liye `0`.
