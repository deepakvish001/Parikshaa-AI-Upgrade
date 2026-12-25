Ek highway ke kinare `n` mobile towers ek line me khade hain. Tower `i` ko har second `a_i` data packets bhejne hote hain.

Padosi towers ka ek **hissa** (towers `l, l+1, ..., r`) ek controller chala sakta hai. Controller ek bundle size `g` chunta hai. Hisse ka har tower apne packets ko theek `g` ke bundles me baant sake, kuch bache nahi. Har tower ko bundle ke andar apna alag label bhi chahiye, isliye `g` hisse ke **towers ki ginti se kam nahi** hona chahiye.

Hissa **good** hai agar aisa koi `g` maujood hai.

**Sabse lambe good hisse me towers ki ginti, aur kul good hisson ki ginti batao.** Do hisse alag hain agar `l` ya `r` alag ho.

Function `sharedGroups(n, a)` likho (Python aur C me: `shared_groups`) jo ye do values lautaye.
