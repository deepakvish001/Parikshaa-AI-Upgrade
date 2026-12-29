**Ek saath blast ho sakne wale chambers ke set ka sabse bada total coal batao.** `n` chambers ek tree hain: chamber `1` upar, aur har doosra `i`, `up[i]` se ek step neeche. Chamber `v` ke **neeche** wo hai jahan `v` se sirf neeche jaakar pahunchein.

`v` blast karne se `coal[v]` tonnes. Uski dhool girti hai: `v` ke neeche zyada se zyada `dust[v]` steps tak ka har chamber is plan me blast nahi ho sakta, kisi bhi kram me. Dhool upar ya doosri branch me nahi jaati. `dust[v] = 0` kuch nuksaan nahi karta.

Har chamber zyada se zyada ek baar, aur koi chuna chamber kisi doosre ki dhool me nahi.

`bestBlasts(n, up, coal, dust)` likho (Python aur C me: `best_blasts`) jo ye total lautaye.
