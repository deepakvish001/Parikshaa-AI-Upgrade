Har subah ek bachcha class monitor banta hai. Har achhe kaam par bachche ko ek ticket milta hai, isliye `tickets[i]`, yaani bachche `i` ke tickets ki ginti, 0, 1 ya bahut ho sakti hai. Zyada ticket matlab zyada mauka.

Saare tickets ek lambi line mein rakhe hain: pehle bachche 0 ke, phir bachche 1 ke, aur aise hi aage. Bachche `i` ka line mein ek **hissa** hai, $start_i$ se $end_i$ tak. Kul $T$ tickets hain, to line $T$ lambi hai.

Har din computer ek random number $u$ deta hai, jo 0 ya usse zyada aur 1 se kam hota hai. Hum line mein jagah $u \cdot T$ tak chalte hain. Monitor wo bachcha $i$ hai jiske liye

$$start_i \le u \cdot T < end_i$$

Yaani theek border wali jagah us hisse ki hai jo wahan se **shuru** hota hai. 0 ticket wale bachche ka koi hissa nahi, wo kabhi monitor nahi banta.

**`pick_monitors(tickets, u)` likho.** `tickets` poore numbers ka 1-D array hai aur `u` 1-D float array, har din ka ek number. Har din ke monitor ka index 1-D array mein return karo, bachche 0 se gine jaate hain. Tickets kharch nahi hote: har din wahi line kaam aati hai. Sabse bade tests mein 40,000 bachche aur 40,000 din hain, aur har din saare bachchon par phir se chalna unke liye bahut slow hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
