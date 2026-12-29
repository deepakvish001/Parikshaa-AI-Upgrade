Har event ke baad un saare towers ki kul flights nikaalo jo storm alert ke andar hain.

Towers ek tree banate hain. Tower `1` root hai, aur har doosra tower `i` tower `boss[i]` ko report karta hai. Tower `i` `flights[i]` flights sambhalta hai.

Tower `v` ka alert `v` aur uske neeche ke har tower ko dhakta hai. Kai alerts se dhaka tower ek hi baar ginta hai.

Events ek ke baad ek aate hain:

- `1 v`: tower `v` ka alert band tha to chalu, chalu tha to band.
- `2 v x`: tower `v` ab `x` flights sambhalta hai.

**Har event ke baad dhake hue towers ki kul flights lautao.**

Function `alertedFlights(n, boss, flights, events)` likho (Python aur C me: `alerted_flights`) jo har event ka ek number lautaye.
