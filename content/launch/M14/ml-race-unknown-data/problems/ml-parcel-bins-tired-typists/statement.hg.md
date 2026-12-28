Ek post office parcels ko teen bins mein baantta hai, `0`, `1` aur `2`. Machines ne har parcel ko naapa, aur thake hue typists ne uska bin type kiya. **Naye parcels ke liye sahi bin batao.** Model tum khud banaoge.

Office apne data ke baare mein ye jaanta hai:

- Ek bin ke parcels ek jaise dikhte hain: naap mein har bin **ek dher** hai. Dher thode se ek doosre par chadhte hain, aur teeno ki shape ek jaisi hai aur parcels lagbhag barabar.
- Naap alag alag units mein hain, aur kuch naap saath saath chalte hain.
- **Lagbhag teen mein se ek type kiya bin galat hai**, aur galtiyan barabar nahi banti: kuch bins mein baaki se bahut zyada hain. Kaunse aur kitni, ye kisi ne nahi likha.
- Naye parcels par tumhe **sahi** bin se jaancha jaata hai, us se nahi jo typist likhta.
- Pehle wala program sabse paas ke purane parcels se vote karwata tha. Wo 70 percent ke aas paas hi raha, bahut zyada parcels dene par bhi.

Score ek test file ke saare cases ke saare naye parcels par nikalta hai:

$$\text{score} = \frac{\#\{\text{new parcels with the right bin}\}}{\#\{\text{new parcels}\}}$$

Jawab tab pass hota hai jab $\text{score} \ge 0.88$.

**`sort_parcels(old, typed, new)` likho.** `old` shape `(n, d)` ka float array hai, `typed` mein `n` type kiye bins hain, aur `new` ki shape `(q, d)` hai. 0 se 2 tak ke `q` whole numbers return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur tumhare jawab print karta hai.
