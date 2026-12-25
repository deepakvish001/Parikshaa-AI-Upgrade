School ka maidan square tiles se bana hai, `r` rows aur `c` columns me. Kabir ki chaabi kho gayi hai aur wo row `sr`, column `sc` wali tile se talaash shuru karta hai.

Uska muh right (bade column ki taraf) hai aur wo phailte chakkaron me chalta hai: 1 step right, 1 step neeche, 2 step left, 2 step upar, 3 step right, 3 step neeche, aur aise hi aage. Har do sides ke baad side 1 step badi ho jaati hai.

Chalte hue wo maidan se bahar jaa kar wapas aa sakta hai. Bahar wale steps bhi steps gine jaate hain, par wahan check karne ko koi tile nahi hai.

**Saari `r · c` tiles us kram me likho jisme Kabir un par pehli baar khada hota hai.** Shuruaat wali tile sabse pehli hai.

Function `searchOrder(r, c, sr, sc)` likho (Python aur C me: `search_order`) jo tiles ko row aur column ke jodon me lautaye.
