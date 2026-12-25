Ek library cards ki ek line rakhti hai, har card par ek number. Librarian line par **ek baar** pehle card se aakhri tak chalta hai aur use saaf karta hai:

- `0` wala card phenk diya jaata hai.
- `-1` wala card ditto card hai: use wahi number milta hai jo ab uske theek pehle wale card par hai. Pehle koi card na ho to wo phenk diya jaata hai.
- `cap` se bada number wala card zyada bhara hai: us par `cap` rehta hai, aur baaki wala naya card theek uske baad lagta hai. Agla number usi naye card ka aata hai, isliye wo phir se bant sakta hai.
- Baaki har card waise hi rehta hai.

**Method `tidy(cards, cap)` likho.** Use mili `LinkedList` ko hi badalna hai. Aas paas ka program likha hua hai aur cards ki ginti, phir cards print karta hai.
