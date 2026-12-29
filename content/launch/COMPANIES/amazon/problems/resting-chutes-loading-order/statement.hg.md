`q` chutes (number `1` se `q`) se truck load karna simulate karo: har baar taiyaar parcels me sabse zyada priority wala lo. Har chute me priority wale parcels ki line hai, aur sirf **aage wala** liya ja sakta hai.

Time minutes `1, 2, 3, ...` me chalta hai. Ek minute me zyada se zyada ek parcel. Jis chute se liya, wo `c` poore minute aaram karti hai: minute `t` par liya to usi chute ka agla parcel minute `t + c + 1` ya baad me hi.

Har minute, jo chutes aaram nahi kar rahi aur khaali nahi, unme se **sabse zyada priority** wala aage ka parcel lo. Do barabar hon to chhote number wali chute. Koi taiyaar na ho to ruko.

**Wo minute batao jab aakhri parcel liya jaata hai, aur har baar li gayi chute ka number, kram se.**

Function `loadingOrder(chutes, c)` likho (Python aur C me: `loading_order`).
