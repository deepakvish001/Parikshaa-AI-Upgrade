Gupta ji Lucknow ke Aminabad me kirana ki dukaan chalate hain. Verma parivaar udhaar par khareedta hai, aur Gupta ji unka khaata apni udhaar diary ke ek page par rakhte hain. Har line ek rakam hai:

- **positive** rakam ka matlab parivaar ne udhaar par saamaan liya;
- **negative** rakam ka matlab unhone paisa wapas diya.

Gupta ji ki ek aadat hai. Har baar jab wo nayi line likhte hain, wo page ke **neeche** dekhte hain. Agar nayi line, apne theek upar ki kuch lines ke saath jo abhi page par hain, **milkar theek 0** ho, to wo hisaab barabar ho gaya, aur wo un saari lines ko ek line se **kaat** dete hain. Kati hui lines chali gayi: wo dobara kabhi nahi gini jaati. Agar aise kai runs ka jod 0 ho, to wo sabse chhota kaatte hain.

Jaise, `50 20 -20` ke baad lines `20 -20` ka jod 0 hai aur wo kat jaati hain, aur sirf `50` bachta hai.

Tumhe `n` rakam usi kram me milti hain jisme wo likhte hain. **Print karo ki wo kitni baar kaatte hain, page par kitni lines bachti hain, aur un lines ki rakam, sabse purani pehle.** Agar koi line nahi bachti, to sirf pehli line print karo.

Ek function `strikeOff(a)` likho (Python aur C me: `strike_off`) jo kaaton ki ginti aur bachi lines lautaye.

`10^5` tak lines ho sakti hain, aur lines ka jod `10^{10}` tak ja sakta hai: jod ke liye 64-bit integers lo (C++ aur C me `long long`, Java me `long`). Har line ke baad page ko neeche se jodna bahut dheema hai jab kuch kat hi nahi raha.
