Bus stand par har service minute `first` par nikalti hai aur phir har `gap` minute par, aakhri bus koi nahi. Ek board wo minutes dikhata hai jin par koi bus nikalti hai.

**Do generator functions likho.**

- `every(first, gap)` `first`, `first + gap`, `first + 2*gap`, ... hamesha yield karta rehta hai.
- `together(sources)` ko badhte numbers wale endless iterables ka array milta hai. Ye unme aane wala har minute badhte order mein yield karta hai, **har minute ek baar**, hamesha.

`together` sirf utna le jitna chahiye. Pehli value ke liye har source se ek value padhta hai. Har agli value se pehle un sources se ek nayi value padhta hai jinka minute abhi diya gaya tha, aur kuch nahi. Driver reads ginta hai.
