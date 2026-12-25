Post office mein ek parcel ek ke baad ek counters se guzarta hai. Parcel ya to **theek** hai (uske paas ek number hai, value) ya **museebat mein** hai (uske paas trouble code hai). Shuru mein wo ek promise `start` hai: fulfilled matlab theek, rejected matlab trouble.

**`runRoute(start, steps)` likho.** `steps` teen tarah ke counters ka array hai:

- `{ kind: "work", ok }` sirf theek parcel ko serve karta hai: `ok(value)` call hota hai.
- `{ kind: "rescue", fail }` sirf trouble wale parcel ko serve karta hai: `fail(code)` call hota hai.
- `{ kind: "both", ok, fail }` `ok(value)` ya `fail(code)` call karta hai, ek visit mein dono kabhi nahi.

Jo counter parcel ko serve nahi karta, wo use bina badle aage bhej deta hai. Call hua function jo **return** kare wo theek parcel ki nayi value hai. Agar wo **throw** kare, to parcel phenki hui cheez ke saath trouble mein hai. Agar wo promise return kare, to uska intezaar karo aur uska outcome lo. Isliye rescue parcel ko phir se theek kar sakta hai.

Aakhri counter ke baad ke outcome ka promise return karo. Code `0` bhi ho sakta hai, aur wo tab bhi trouble hai. Aapke function ke aas paas ka program outcome aur function call karne wale counters print karta hai.
