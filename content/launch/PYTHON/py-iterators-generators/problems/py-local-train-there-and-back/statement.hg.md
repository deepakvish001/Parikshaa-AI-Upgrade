Aisa iterator likho jo pehle station se aakhri tak jaakar wapas aane wali train ke station naam de. Aakhri station **ek hi baar** aata hai, mudte waqt.

**Class `RoundTrip` likho.** `RoundTrip(stations)` names ki list leta hai. Object khud apna **iterator** hai: usme `__iter__` hai jo object ko hi return karta hai, aur `__next__` jo agla naam return karta hai. Safar khatam hone ke baad `__next__` `StopIteration` raise karta hai, aur har agli call par bhi karta hai.

Stations `a b c` ke liye names `a b c b a` hain. Ek hi station ho to sirf wahi ek naam.

Class ke aas paas ka program usi route ki **do** trains ek saath chalata hai.
