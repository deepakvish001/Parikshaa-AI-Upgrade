Do cages, `A` aur `B`, do padosi mine shafts me upar neeche chalte hain. Shuru me `A` level `p` par hai aur `B` level `q` par. `n` jobs hain, aur unhe theek diye gaye order me karna hai, ek baar me ek. Job `i` ke liye ek cage apne abhi ke level se khaali level `from[i]` par jaata hai, coal load karta hai, aur use level `to[i]` par le jaata hai. Phir wo wahin ruka rehta hai jab tak use agla job na mile. Tab tak doosra cage nahi hilta.

Motors garam hote hain: **koi cage lagataar `limit` se zyada jobs nahi kar sakta**. Jab beech me doosra cage ek job kar leta hai, to ginti phir se shuru hoti hai.

Cage ka travel un levels ki ginti hai jo wo paar karta hai, khaali ya bhara: level `x` se level `y` jaana `|x − y|` hai.

**Saare jobs ke liye dono cages ka sabse kam total travel batao.**

Function `leastTravel(n, limit, p, q, from, to)` likho (Python aur C me: `least_travel`) jo ye total lautaye.
