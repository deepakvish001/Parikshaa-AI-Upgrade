**`Book` class likho**: gaon ki library mein kitaab ki ek copy, jo reader ko di jaati hai aur wapas aati hai.

- `Book(title)`: nayi copy. Wo shelf par hai aur kabhi di nahi gayi.
- `title()`: jo title diya gaya tha.
- `lend(reader)`: copy `reader` ko deta hai. Copy shelf par thi to `true` return karta hai. Kisi ke paas ho to `false` return karta hai aur kuch nahi badalta, tab bhi jab wo wahi reader ho.
- `giveBack()`: copy ko shelf par wapas rakhta hai. Jis reader ke paas thi uska naam return karta hai, ya `-` jab wo pehle se shelf par thi.
- `holder()`: abhi copy jis reader ke paas hai uska naam, ya `-` jab wo shelf par hai.
- `timesLent()`: ye copy sach mein kitni baar di gayi. Jis `lend` ne `false` return kiya wo nahi gina jaata.

**Library ke paas ek hi title ki kai copies ho sakti hain.** Har copy apna alag object hai: ek dene se baaki sab waise hi rehti hain.

Python mein do shabd wale methods ke naam `give_back` aur `times_lent` hain.
