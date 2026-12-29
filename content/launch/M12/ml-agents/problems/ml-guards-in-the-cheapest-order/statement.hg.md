Helper ke message par guard checks ka wo order dhoondo jisme average me sabse kam time lage.

Checks ek ke baad ek chalte hain. Jaise hi ek check message rokta hai, baaki **nahi chalte aur unka kharch nahi**. Team ka check $i$ `cost[i]` milliseconds leta hai aur message ko `stop[i]` chance se rokta hai, doosre checks kuch bhi karein. To saare checks ke order $1, 2, 3, \dots$ ka average time hai

$$c_1 + (1 - s_1)\, c_2 + (1 - s_1)(1 - s_2)\, c_3 + \dots$$

jahan $c$ cost aur $s$ rokne ki chance. Order tum chun sakte ho, do rules ke saath:

- Team ke andar checks diye order me hi rehte hain, kyunki har ek pichhle ka result use karta hai.
- Team `tight` ho to uske checks seedhe ek ke baad ek chalte hain, beech me doosri team ka check nahi. Na ho to doosri teams ke checks beech me aa sakte hain.

Har check ka ek number aur hai, `catch[i]`: asli attack rokne ki chance, wo bhi doosre checks se independent. Attacks itne kam hain ki average time me nahi ginte.

**`cheapest_round(teams)` likho.** `teams` list hai; har team boolean aur same length ke teen 1-D float arrays ka tuple `(tight, cost, stop, catch)` hai. Do numbers return karo: rules maanne wale saare orders me **sabse kam average time**, aur das lakh (one million) attacks me se average kitne **saare** checks paar karte hain. Inputs ko mat badalna.

50,000 checks ho sakte hain, ek team me ya kai me.
