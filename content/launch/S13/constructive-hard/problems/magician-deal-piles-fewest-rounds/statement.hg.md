Ek jaadugar ke paas `n` cards ki deck hai jin par `1` se `n` tak numbers hain, aur ek table hai jis par ek line me `p` spots hain.

Ek **round** me wo poori deck deal karta hai, ek baar me ek card, hamesha deck ka sabse upar wala card. Har card wo apni pasand ke spot par rakhta hai, wahan pehle se pade cards ke **upar**. Phir wo piles ko palte bina samet leta hai: spot `1` ki pile sabse upar, uske neeche spot `2` ki pile, aur aise hi aage, spot `p` ki pile sabse neeche. Koi spot khaali bhi reh sakta hai.

Wo chahta hai ki deck upar se neeche `1, 2, ..., n` ho jaaye.

**Sabse kam rounds wala plan print karo.** Plan har round ke liye har card ka spot batata hai, usi kram me jisme cards deal hote hain.

Function `dealPlan(n, p, deck)` likho (Python aur C me: `deal_plan`) jo rounds lautaye.
