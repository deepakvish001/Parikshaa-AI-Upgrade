Ek local train pehle station se chalti hai, aakhri tak jaati hai, aur wapas pehle par aati hai. Jaate aur aate hue wo har station announce karti hai. Aakhri station **ek hi baar** announce hota hai, mudte waqt.

**Class `RoundTrip` likho.** `RoundTrip(stations)` names ki list leta hai. Object khud apna **iterator** hai: usme `__iter__` hai jo object ko hi return karta hai, aur `__next__` jo agla announce hone wala naam return karta hai. Safar khatam hone ke baad `__next__` `StopIteration` raise karta hai, aur har agli call par bhi karta hai.

Stations `a b c` ke liye names `a b c b a` hain. Ek hi station ho to sirf wahi ek naam.

Class ke aas paas ka program likha hua hai. Wo usi route ki **do** trains ek saath chalata hai.
