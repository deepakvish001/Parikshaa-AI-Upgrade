Munnar ke ek tea garden ki hedge me `n` paudhe ek row me hain, dhalaan par upar ki taraf. Paudha `i` deewar ke nishaan se `height[i]` cm upar hai. Photo ke liye hedge ko halki seedhi jaisa dikhna chahiye: koi paudha apne pehle wale se neecha na ho, aur koi paudha apne pehle wale se `step` cm se zyada ooncha na ho.

Paudhe ko ek cm neecha ya ooncha karne ka cost 1 rupaya hai. Nayi heights integers hain, aur koi paudha nishaan se neeche nahi jaata, yaani har height kam se kam 0 hai.

Kul `n` hafte hain. Hafte `i` me ek visitor aata hai jise vaada kiya gaya hai ki paudha `i` theek `promise[i]` cm ooncha hoga. Uske liye hedge ko sabse kam cost me shape dete hain, saare paudhon par seedhi wala rule aur ye ek height fix rakhkar. Visit ke baad saare paudhe wapas purani heights `height[1..n]` par aa jaate hain, isliye har hafta usi hedge se shuru hota hai.

**Saare `n` hafton ka total cost nikaalo.**

Function `totalTrim(n, step, height, promise)` likho (Python aur C me: `total_trim`) jo ye total lautaye.
