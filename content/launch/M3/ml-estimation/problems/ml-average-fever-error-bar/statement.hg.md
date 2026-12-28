Kuch clinics fever naapte hain. Ek table mein har **column** ek clinic hai aur har **row** uske `n` patients mein se ek. Health office ko har clinic ka average fever chahiye aur uske saath ek imaandar range, kyunki kam patients ka average chance se idhar udhar ho sakta hai.

Ek column ki values $x_1, \ldots, x_n$ hain aur mean $\bar{x}$. Pehle akele patients ka spread nikalo. Ye $n - 1$ se divide hota hai:

$$s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}$$

Sample badalne par average ek akele patient se kam hilta hai. Jab patients ek doosre par depend nahi karte, average ka variance ek patient ke variance ko **$n$ se divide** karke milta hai. Average ki **error** $e$ us variance ka square root hai, jahan ek patient ka variance $s^2$ maana jaata hai. Range $\bar{x} - z e$ se $\bar{x} + z e$ tak hai, jahan number $z$ office deta hai.

**`error_bars(X, z)` likho.** `X` 2-D float array hai, `n` rows aur `d` columns ka. Aisa 2-D array return karo jisme ek row ek clinic ho (`d` rows) aur 4 columns hon: $\bar{x}$, $e$, range ka neeche wala sira aur upar wala sira.

Sirf ek patient ho (`n = 1`) to error koi nahi bata sakta. Tab $e$ ko `-1` likho, aur dono sire average hi rakho. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
