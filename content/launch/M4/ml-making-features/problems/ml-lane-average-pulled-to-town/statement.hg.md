Selvi Madurai ki ek kirana dukaan ke liye delivery karti hai. Har purane order ka lane number aur kharch hue rupaye use pata hain. Uske model ko har gali ka ek number chahiye: wahan ka ghar aam taur par kitna kharch karta hai. Par ek ameer order wali gali ameer gali jaisi dikhegi, isliye chhoti galiyon ko poore sheher ke average ki taraf kheencha jaata hai.

$T$ **saare purane orders** ka average hai. Gali $c$ ke liye $n_c$ uske purane orders ki ginti aur $S_c$ unke rupayon ka sum hai. Kheench $m \ge 0$ ke saath gali ka number hai

$$e_c = \frac{S_c + m \cdot T}{n_c + m}$$

Jis gali ka koi purana order nahi hai, use $T$ milta hai.

**`lane_averages(lane, spent, new_lane, m)` likho.** `lane` aur `spent` lambai `n` ke 1-D integer arrays hain, `new_lane` lambai `q` ka 1-D integer array hai, aur `m` ek whole number hai. Lambai `q` ka float array return karo jismein har naye order ki gali ka number ho, input ke kram mein. Lane numbers ek billion tak bade ho sakte hain, isliye wo naam hain, position nahi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
