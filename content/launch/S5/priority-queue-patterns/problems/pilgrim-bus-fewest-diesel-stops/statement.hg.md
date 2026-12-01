Gurpreet Haridwar ki ek travel agency ki yatra bus chalata hai. Har trip ek lambi sadak par hoti hai, km 0 se mandir wale shehar tak, jo km `D` par hai. Bus ke tank me shuru me `f` litre diesel hota hai, aur bus **har km me theek 1 litre** jalati hai. Tank bahut bada hai, isliye kabhi poora nahi bharta.

Sadak par `n` diesel pumps hain. Pump `i` km `x[i]` par hai, aur bus ko `g[i]` litre de sakta hai. Agar bus kisi pump par rukti hai, to Gurpreet saare `g[i]` litre ek saath le leta hai. Rukne me time lagta hai, kyunki har baar yatri chai ke liye utarte hain. Isliye Gurpreet kam se kam stops chahta hai.

**Har trip ke liye print karo ki km `D` tak pahunchne ke liye bus ko kam se kam kitne pump stops chahiye.** Agar bus km `D` tak pahunch hi nahi sakti, to `-1` print karo.

Kuch baatein zaroori hain:

- Agar tank theek kisi pump par khaali hota hai, to bus us pump tak pahunch gayi hai aur wahan diesel le sakti hai.
- Khaali tank ke saath km `D` par pahunchna theek hai.
- Agar `f` pehle se kam se kam `D` hai, to jawab `0` hai.
- Pumps sadak ke kram me diye gaye hain, aur do pumps kabhi ek hi km par nahi hote.

Kul `t` trips hain. Function `fewestStops(D, f, x, g)` likho (Python aur C me: `fewest_stops`) jo ek trip ka jawab lautaye. Pumps chunne ke saare tareeke aazmana bahut dheema hai: ek trip me `10^5` tak pumps ho sakte hain.
