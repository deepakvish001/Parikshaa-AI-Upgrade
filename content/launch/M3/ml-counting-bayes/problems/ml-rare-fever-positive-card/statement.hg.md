Ek clinic ek rare monsoon bukhaar ka test chhote card se karti hai, jo laal ho jaata hai (**positive**) ya safed rehta hai (**negative**). Card galtiyan karta hai. Har gaon ke liye clinic ko 0 se 1 tak ke teen numbers pata hain:

- `ill`: gaon ke logon ka wo hissa jinhe bukhaar hai;
- `hit`: iska chance ki beemar insaan ke liye card laal ho;
- `alarm`: iska chance ki **healthy** insaan ke liye card laal ho.

Gaon se ek insaan random chuna jaata hai, aur card ek baar use hota hai. Clinic ko do chances chahiye:

1. $P(\text{ill} \mid \text{red})$: insaan beemar hai, jab pata ho ki card laal hua;
2. $P(\text{ill} \mid \text{white})$: insaan beemar hai, jab pata ho ki card safed raha.

**`after_card(ill, hit, alarm)` likho.** Teeno arguments length `n` ke 1-D float arrays hain, har gaon ke liye ek jagah. Length `n` ke do 1-D float arrays return karo: pehle har gaon ka pehla chance, phir doosra.

Kuch gaon mein ek rang kabhi aa hi nahi sakta: jaise, koi beemar nahi hai aur `alarm` 0 hai, to koi card laal nahi hota. Jo rang aa hi nahi sakta, uske diye hone par chance ka koi matlab nahi. Us jagah `-1.0` rakho. Koi rang theek tabhi nahi aa sakta jab uska kul chance 0 ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
