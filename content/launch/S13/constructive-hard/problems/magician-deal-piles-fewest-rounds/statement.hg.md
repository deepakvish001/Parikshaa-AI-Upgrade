**Sabse kam rounds wala plan print karo jisse deck upar se neeche `1, 2, ..., n` ho jaaye.** Plan har round ke liye har card ka spot batata hai, usi kram me jisme cards deal hote hain.

- `n` cards ki deck hai (numbers `1` se `n`), aur ek line me `p` spots hain.
- Ek **round** me poori deck deal hoti hai, ek baar me ek card, hamesha deck ka sabse upar wala card.
- Har card tumhari pasand ke spot par jaata hai, wahan pehle se pade cards ke **upar**.
- Phir piles ko palte bina samet liya jaata hai: spot `1` ki pile sabse upar, uske neeche spot `2` ki, aur aise hi, spot `p` ki pile sabse neeche.
- Koi spot khaali bhi reh sakta hai.

Function `dealPlan(n, p, deck)` likho (Python aur C me: `deal_plan`) jo rounds lautaye.
