Ek coal mine me `n` chambers hain. Chamber `1` sabse upar hai. Baaki har chamber `i` ek chamber `up[i]` ke theek neeche latka hai, exactly ek step neeche. Koi chamber `v` ke **neeche** hai agar `v` se sirf neeche jaate hue us tak pahunch sakte ho.

Chamber `v` ko blast karne se `coal[v]` tonnes milta hai. Lekin uski dhool neeche girti hai: `v` ke neeche ka har chamber jo `v` se zyada se zyada `dust[v]` steps neeche hai, dhool se bhar jaata hai aur is plan me blast ho hi nahi sakta, kisi bhi order me. Dhool kabhi upar nahi jaati, aur kabhi bagal ki doosri branch me nahi jaati. Agar `dust[v] = 0` hai, to blast kisi chamber ko nuksaan nahi karta.

Har chamber zyada se zyada ek baar blast hota hai. Chuna hua chamber kisi doosre chune hue chamber ki dhool me nahi hona chahiye.

**Aise chambers ke set ka sabse bada total coal batao jo saare blast ho sakein.**

Function `bestBlasts(n, up, coal, dust)` likho (Python aur C me: `best_blasts`) jo ye total lautaye.
