Ek housing society ki purani lift ki cable ghisi hui ho sakti hai. Aisa kam hota hai. Kai chhote alarm lift par nazar rakhte hain, aur koi bhi perfect nahi hai: cable ghisi ho tab bhi alarm chup reh sakta hai, aur cable theek ho tab bhi baj sakta hai.

Kisi bhi reading se pehle cable ghisi hone ka chance `start` hai. Alarm number `j` ke liye, ginti 0 se:

- `hit[j]` wo chance hai ki wo ek reading mein baje **jab cable ghisi ho**;
- `false[j]` wo chance hai ki wo ek reading mein baje **jab cable theek ho**.

Readings ek ke baad ek aati hain. Reading `i` alarm `which[i]` ki hai, aur `rang[i]` bajne par 1 aur khamoshi par 0 hai. Ek hi alarm kai baar padha ja sakta hai. Is dauraan cable nahi badalti, aur uski haalat pata ho to koi reading doosri par nirbhar nahi karti.

**`fault_chances(start, hit, false, which, rang)` likho.** `start` ke alawa sab 1-D arrays hain. 1-D array return karo, har reading ka ek number: cable ghisi hone ka chance, jab **is reading tak ki saari readings, ise milakar,** pata hain.

Readings hazaaron ho sakti hain, aur ghantiyon ki lambi kataar ke baad khamoshi ki lambi kataar aa sakti hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
