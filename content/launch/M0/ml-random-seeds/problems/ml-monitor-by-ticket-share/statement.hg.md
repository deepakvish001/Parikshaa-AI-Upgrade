Har din ke random number `u` ke liye batao kaunsa bachcha chuna gaya, jahan bachche ka chance uske tickets ke hisaab se hai.

`tickets[i]`, yaani bachche `i` ke tickets, 0, 1 ya bahut ho sakte hain. Saare tickets ek lambi row me hain: pehle bachche 0 ke, phir bachche 1, aur aise hi aage. To bachche `i` ka row me ek **hissa** hai, $start_i$ se $end_i$ tak, aur kul $T$ tickets hon to row $T$ lambi hai.

$u$ 0 ya zyada aur 1 se kam hai. Row me jagah $u \cdot T$ par jao. Chune gaye bachche $i$ ke liye

$$start_i \le u \cdot T < end_i$$

Yaani theek border wali jagah us hisse ki hai jo wahan se **shuru** hota hai. 0 tickets wala bachcha kabhi nahi chuna jaata.

**`pick_monitors(tickets, u)` likho.** `tickets` poore numbers ka 1-D array hai aur `u` 1-D float array, har din ka ek number.

**Har din ke chune gaye bachche ke index ka 1-D array return karo**, ginti 0 se. Tickets khatam nahi hote: har din wahi row.

Sabse bade tests me 40,000 bachche aur 40,000 din hain, to har din saare bachchon par dobara ghumna bahut dheema hai. Aas paas ka program cases padhta hai aur results print karta hai.
