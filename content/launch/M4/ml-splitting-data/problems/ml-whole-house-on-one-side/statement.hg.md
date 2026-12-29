Aisa train-test split theek karo jisme ek ghar ki saari rows ek hi taraf rehni chahiye. Abhi ka program bina error ke chalta hai, par model test mein sirf 4 units se chookta hai aur ek nayi colony mein, jahan ke ghar usne kabhi nahi dekhe, 19 units se. **Bug dhoondho aur theek karo.**

`house[i]` row `i` ka house number hai, aur `order` mein har house number ek baar hai. Program ko ye karna chahiye:

1. `order` mein gharon par chalo. Ghar ki **saari rows** test pile mein daalo.
2. Jaise hi test pile mein saari `n` rows ke **kam se kam** `percent` percent aa jaayein, ruk jao.
3. `order` ka aakhri ghar kabhi nahi liya jaata, hissa poora na ho tab bhi. Isliye train pile kabhi khaali nahi.
4. Jo rows test pile mein nahi, wo train pile hain.

Pehla ghar hamesha liya jaata hai. Test pile maange hisse se badi ho sakti hai, kyunki aakhri liya ghar poora aata hai.

**`split_houses(house, order, percent)` theek karo.** `house` aur `order` 1-D integer arrays hain. **Train pile aur test pile ke row numbers return karo**, dono badhte kram mein. Rows 0 se gini jaati hain. Inputs mat badalna.
