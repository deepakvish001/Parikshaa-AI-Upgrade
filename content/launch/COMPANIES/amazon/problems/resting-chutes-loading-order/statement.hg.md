Ek truck `q` chutes se load hota hai, number `1` se `q` tak. Har chute me parcels ki ek line hai, aur sirf **aage wala** parcel liya ja sakta hai. Har parcel ki ek priority hai.

Time minutes `1, 2, 3, ...` me chalta hai. Ek minute me loader zyada se zyada ek parcel leta hai. Jis chute se liya, wo `c` poore minute aaram karti hai: minute `t` par parcel liya to usi chute ka agla parcel minute `t + c + 1` ya baad me hi le sakte ho.

Har minute, jo chutes aaram nahi kar rahi aur khaali nahi hain, unme se wo **sabse zyada priority** wala aage ka parcel leta hai. Do aage wale barabar hon to chhote number wali chute. Koi chute taiyaar na ho to wo rukta hai.

**Wo minute batao jab aakhri parcel liya jaata hai, aur har baar li gayi chute ka number, kram se.**

Function `loadingOrder(chutes, c)` likho (Python aur C me: `loading_order`).
