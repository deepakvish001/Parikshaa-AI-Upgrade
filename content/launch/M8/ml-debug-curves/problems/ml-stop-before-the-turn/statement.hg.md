Ek lab aisa model train karti hai jo andaza lagata hai ki bus stop par kitne log khade honge. Har epoch ke baad wo training rows ka loss likhti hai aur validation rows ka bhi, jin par model kabhi train nahi hota. Kisi jagah ke baad pehla girta rehta hai jabki doosra mud kar chadhne lagta hai. Ek chhota tool dono logs padh kar batata hai ki run kahan khatam hona chahiye tha. Use ek junior engineer ne likha hai, aur tum uska review kar rahe ho.

`train` aur `val` 1-D arrays hain, har epoch ka ek loss; epochs 1 se gine jaate hain. `when_to_stop(train, val, patience, gain)` ko ye **karna chahiye**:

- Epoch 1 pehla **kept** epoch hai.
- Phir epochs ko kram mein padho. Epoch tab **better** hai jab uska validation loss kept epoch ke validation loss se `gain` se **zyada** neeche ho:

$$\text{val}_e < \text{val}_{\text{kept}} - \text{gain}$$

- Better epoch hi naya kept epoch ban jaata hai. Jo epoch better nahi hai wo kuch nahi badalta, chahe uska loss thoda kam ho.
- Run us pehle epoch par rukta hai jahan lagataar pichhle `patience` epochs, is epoch ko mila kar, koi bhi better nahi tha. Aisa kabhi na ho to run log ke aakhri epoch par rukta hai.

Teen cheezein return karo: kept epoch, stop epoch, aur kept epoch par gap $\text{val}_{\text{kept}} - \text{train}_{\text{kept}}$. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Jab validation loss aaram se girta hai aur phir aaram se chadhta hai, jawab sahi aata hai. Asli logs mein, jo hilte rehte hain, run aksar mod ke bahut aage tak chalta hai, aur tool jo epoch rakhta hai wo saaf taur par achha nahi hota: plot dekho to pehle ka ek epoch bahut kam validation loss wala milta hai. Dheere dheere girne wale logs mein ulta hota hai: tool jaldi haar maan leta hai.

Program chalta hai. **Galti dhoondo aur `when_to_stop` ko theek karo.**
