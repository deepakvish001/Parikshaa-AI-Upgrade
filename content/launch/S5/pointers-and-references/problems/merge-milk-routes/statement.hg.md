Har subah do doodhwale, Bhau aur Ganesh, Shivaji Nagar ke flats me doodh ke packets pahunchate hain. `n` packets hain, `1` se `n` tak numbered. Har packet ka ek delivery time `time[i]` hai, aadhi raat ke baad minutes me (`1` se `1440` tak).

Bhau ke packets **route A** banate hain aur Ganesh ke packets **route B**. Har route links ki ek chain hai: `a` route A ka pehla packet hai, `b` route B ka pehla packet hai, aur `next[i]` wo packet hai jo apne hi route par packet `i` ke baad aata hai, ya `0` agar packet `i` aakhri hai. Ek route khaali ho sakta hai (uska pehla packet `0` hai), par dono nahi. Har packet theek ek route par hai.

Har route pehle se time ke kram me hai: route par kisi packet ka time apne pehle wale packet se pehle ka nahi.

Aaj Ganesh ko bukhaar hai, to Bhau sab kuch ek route par le jaata hai, phir se time ke kram me. Wo ise aise banata hai:

- wo route A par bache pehle packet aur route B par bache pehle packet ko dekhta hai;
- jiska time pehle hai wo naye route par agla jaata hai;
- agar dono ka **time barabar hai, to route A ka packet pehle jaata hai**;
- jab ek route khatam ho jaaye, to doosre route ke baaki packets apne kram me peeche aate hain.

**Naye route ke packet numbers kram me print karo.**

Ek function `mergeRoutes(tm, nxt, a, b)` likho (Python aur C me: `merge_routes`) jo **packets ko relink kare**, unhe kisi nayi list me copy kiye bina, aur naye route ka pehla packet lautaye. Tum pointers ya references ke saath asli nodes use kar sakte ho, ya arrays jaise input deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Naye route ke aakhri packet par ek pointer `tail` rakho, aur use ek dummy packet se shuru karo. Har step ek packet ko `tail` ke peeche jodta hai aur `tail` ko us par le jaata hai. End me ek link bache hue route ke baaki hisse ko jodta hai.
