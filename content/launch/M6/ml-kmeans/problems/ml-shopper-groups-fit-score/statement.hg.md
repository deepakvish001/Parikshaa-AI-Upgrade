Ek mall ne apne shoppers ko groups mein baanta hai. Har shopper ke liye hum poochhte hain: kya ye shopper agle sabse achhe group se zyada apne group ke paas hai? Aam seedhi distance ke saath (squared nahi), shopper $i$ ke liye:

- $a_i$ apne group ke **baaki** members se mean distance hai.
- $b_i$: har doosre group ke liye uske saare members se mean distance lo; $b_i$ in means mein sabse chhota hai.

$$s_i = \frac{b_i - a_i}{\max(a_i, b_i)}$$

Score achhe fit par 1 ke paas, border par 0 ke paas, aur doosra group zyada paas ho to 0 se neeche hota hai. Teen khaas cases mein $s_i = 0$ hai: shopper apne group mein akela hai, $\max(a_i, b_i) = 0$ hai, ya kul ek hi group hai.

**`fit_score(shoppers, group)` likho.** `shoppers` shape `(n, d)` ka float array hai aur `group` length `n` ka integer array. Group numbers koi bhi whole numbers ho sakte hain, beech mein gaps ke saath, jaise 4, 7 aur 90. Saare $s_i$ ka mean return karo, aur ek array jismein har group ke andar $s_i$ ka mean ho, **group number ke badhte kram** mein.
