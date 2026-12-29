**Kursi uthaane ke kam se kam total minutes batao, taaki har room me pehle jitni kursiyaan ho jaayein.**

`n` moves ki ek list hai. Move `i` me **ek** kursi room `from[i]` se room `to[i]` gayi. Saari kursiyaan ek jaisi hain, aur har room me kaafi kursiyaan thin. Kaunsi kursi kahan jaaye, isse farak nahi padta.

Wapas rakhne ke rules, ek baar me ek kursi:

- Room `x` ka floor `x / 100` hai, neeche round karke.
- **Usi floor** ke doosre room tak le jaane me `1` minute lagta hai.
- **Doosre floor** ke room tak le jaane me `3` minute lagte hain, floors koi bhi hon.
- Khaali haath chalne me koi time nahi lagta.

Function `carryMinutes(from_room, to_room)` likho (Python aur C me: `carry_minutes`) jo ye lautaye.
