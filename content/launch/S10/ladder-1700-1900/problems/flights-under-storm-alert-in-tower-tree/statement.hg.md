Control towers ek tree banate hain. Tower `1` head office hai, aur baaki har tower `i`, tower `boss[i]` ko report karta hai. Tower `i` `flights[i]` flights sambhal raha hai.

Kisi bhi tower par **storm alert** switch on ho sakta hai. Tower `v` ka alert `v` aur tree me uske neeche ke har tower ko cover karta hai. Kai alerts se cover hua tower phir bhi ek hi baar gina jaata hai.

Events ek ke baad ek hote hain:

- `1 v`: tower `v` ka alert off tha to on, aur on tha to off ho jaata hai.
- `2 v x`: tower `v` ab `x` flights sambhalta hai.

**Har event ke baad covered towers ki total flights batao.**

Function `alertedFlights(n, boss, flights, events)` likho (Python aur C me: `alerted_flights`) jo har event ka ek number lautaye.
