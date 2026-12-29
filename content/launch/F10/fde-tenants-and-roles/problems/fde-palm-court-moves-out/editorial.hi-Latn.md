## Idea

"Humne delete chala diya" ek daava hai. Saboot batata hai ki **kya-kya tha, aur doosri baar dekhne par kuch nahi mila**. Isliye ginne wala wahi function do baar chalta hai, ek baar pehle aur ek baar baad me, aur koi zero haath se nahi likhta.

## Ek-ek kadam

**1. Pehle darwaza band.** Hum delete karte hain aur gate par guard likhta rehta hai. Ginti ke baad aaya visit kisi number me nahi hota, aur shayad reh bhi jaata. `state: "leaving"` ke baad kuch naya nahi aata.

**2. Delete se pehle `found` likho.** Photo store doosri photo par fail hota hai; agli call 0 visits aur 2 photos ginti, aur vakeel padhta ki visits kabhi the hi nahi. `society.found ?? …` sirf ek baar ginta hai.

**3. Har store ka apna tareeka.**

- Visits: field se.
- Photos: naam ki shuruaat se, **slash ke saath**. Akela `palm` to `palm-grove/gate-1.svg` ki bhi shuruaat hai.
- Log: Farida do gates par hai. Sirf uski ye jagah jaati hai; insaan tab jaata hai jab koi jagah na bache.
- Invoices: kanoon ko number aur rakam chahiye, John Mathew ka naam nahi.

**4. Phir se dekho.** Hold wali photo ke baare me `removePhoto` ne kuch nahi kaha. Wo sirf nayi list me dikhti hai. Jab tak kuch bacha hai, jawab `502` hai aur saboot nahi banta.

**5. Saboot rakho.** Usme numbers aur dates hain, naam nahi: jis saboot me personal data ho, agli baar usi ko delete karna padega. Doosri call wahi saboot lautati hai.

## Aam galtiyan

- **Code me likhe hue zero.** Phir saboot har din sahi hai, bas us din nahi jis din zaroorat hai.
- **Backups par chup rehna.** Unme abhi sab kuch hai. "Sab delete ho gaya" se ek sachchi date zyada kaam ki hai.

## Customer ke yahan

Stores ki list unke saath contract ki **shuruaat** me banao: aapka har naya store (search index, exports, mail ka tool) jis din bane, usi din `lookFor` me uski ek line jude.

[[code-tabs]]
