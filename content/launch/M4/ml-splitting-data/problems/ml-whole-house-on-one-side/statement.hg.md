Bhopal ki ek bijli company ke paas har ghar ki kai mahine ki meter rows hain. Ek model train rows se seekhta hai aur test rows par parkha jaata hai. Test mein wo sirf 4 units se chookta hai. Par jis colony ke ghar usne kabhi nahi dekhe, wahan wo 19 units se chookta hai. Dono piles banane wala program bina kisi error ke chalta hai, aur wo editor mein pehle se hai. **Bug dhoondho aur theek karo.**

Program ko ye karna chahiye. `house[i]` row `i` ka house number hai, aur `order` mein har house number ek baar hai.

1. Gharon par `order` ke kram mein chalo. Ghar ki **saari rows** test pile mein daalo.
2. Jaise hi test pile mein sabhi `n` rows ka **kam se kam** `percent` percent aa jaaye, ruk jao.
3. `order` ka aakhri ghar kabhi nahi liya jaata, chahe hissa poora na hua ho. Isliye train pile kabhi khaali nahi hoti.
4. Jo rows test pile mein nahi hain, wo sab train pile hain.

Pehla ghar hamesha liya jaata hai. Test pile maange gaye hisse se badi ho sakti hai, kyunki aakhri liya gaya ghar poora aata hai.

**`split_houses(house, order, percent)` ko theek karo.** `house` aur `order` 1-D integer arrays hain. Train pile aur test pile ke row numbers return karo, dono badhte kram mein. Rows ki ginti 0 se shuru hoti hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur dono piles print karta hai.
