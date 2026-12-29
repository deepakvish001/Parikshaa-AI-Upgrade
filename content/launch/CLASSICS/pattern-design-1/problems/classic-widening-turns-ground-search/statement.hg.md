Start tile se spiral me chalo aur har tile pehli baar pahunchne ke kram me likho. Maidan me `r` rows aur `c` columns hain. Kabir row `sr`, column `sc` wali tile se shuru karta hai.

Uska muh right (bade column ki taraf) hai aur wo phailte chakkaron me chalta hai: 1 step right, 1 step neeche, 2 step left, 2 step upar, 3 step right, 3 step neeche, aur aise hi aage. Har do sides ke baad side 1 step badi ho jaati hai.

Wo maidan se bahar jaa kar wapas aa sakta hai. Bahar ke steps bhi gine jaate hain, par wahan koi tile nahi hai.

**Saari `r · c` tiles us kram me likho jisme Kabir un par pehli baar khada hota hai.** Shuruaat wali tile sabse pehli hai.

Function `searchOrder(r, c, sr, sc)` likho (Python aur C me: `search_order`) jo tiles ko row aur column ke jodon me lautaye.
