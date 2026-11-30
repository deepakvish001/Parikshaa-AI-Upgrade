Meena Chennai me apne cricket club ki scorebook rakhti hai. Season ke ant me use **club ke kul overs** chahiye, isliye wo apni book ka har spell jodti hai.

Cricket me ek over me **6 balls** hoti hain. Spell `overs.balls` ki tarah likha jaata hai: `3.4` ka matlab 3 poore overs aur 4 balls aur, yaani 22 balls. Balls wala hissa hamesha 0 se 5 hota hai, kyunki 6 balls se agla over ban jaata hai. To `3.4` decimal number 3.4 **nahi** hai: `0.4 + 0.4` 8 balls hai, jo `1.2` hai, `0.8` nahi.

Input me har spell do integers `o b` ki tarah diya hai. **Saare spells ka total usi `overs.balls` roop me print karo.**

Isse do functions se likho:

- `totalBalls(overs, balls)` overs ka array aur balls ka array leta hai, har spell ka ek box, aur kul balls lautata hai;
- `asOvers(total)` balls ki ginti ko wapas `overs.balls` text me badalta hai, jaise 62 balls ko `10.2` me.

Unke aas-paas ka program input padhta hai aur text print karta hai. Har spell me kam se kam 1 ball hai. Agar total poore overs ka ho, to `.0` print karo, jaise `10.0`.
