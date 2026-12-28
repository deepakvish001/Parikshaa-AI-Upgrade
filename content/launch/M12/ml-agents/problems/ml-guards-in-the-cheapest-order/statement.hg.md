Travel desk ka helper jawab dene se pehle apna message guards se guzaarta hai: card number, kharab link, aise daam jo sahi ho hi nahi sakte, inke chhote checks. Checks ek ke baad ek chalte hain. Jaise hi koi check message ko rokta hai, baaki checks **chalte hi nahi aur unka koi kharch nahi** hota.

Checks teams mein hain. Team ka check $i$ `cost[i]` milliseconds leta hai aur message ko `stop[i]` chance se rokta hai, baaki checks jo bhi karein. Isliye sab checks ke ek kram $1, 2, 3, \dots$ ka average time hai

$$c_1 + (1 - s_1)\, c_2 + (1 - s_1)(1 - s_2)\, c_3 + \dots$$

jahan $c$ cost hai aur $s$ rokne ka chance.

Kram tum chun sakte ho, do niyam ke saath:

- Team ke andar checks usi kram mein rehte hain jisme diye gaye hain, kyunki har check pichhle ki dhoondhi cheez istemal karta hai.
- Team `tight` ho to uske checks seedhe ek ke baad ek chalte hain, beech mein kisi aur team ka check nahi. Tight na ho to doosri teams ke checks beech mein aa sakte hain.

Har check ka ek aur number hai, `catch[i]`: asli hamle ko rokne ka chance, ye bhi baaki checks se alag. Hamle itne kam hain ki average time mein nahi gine jaate.

**`cheapest_round(teams)` likho.** `teams` ek list hai; har team ek tuple `(tight, cost, stop, catch)` hai, ek boolean aur barabar lambai ke teen 1-D float arrays. Do numbers return karo: niyam maanne wale sab krams mein **sabse kam average time**, aur one million hamlon mein se average kitne **sab** checks paar kar jaate hain. Inputs ko mat badalna.

50,000 checks ho sakte hain, ek team mein ya bahut si teams mein.
