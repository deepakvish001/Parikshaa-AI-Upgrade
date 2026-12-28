Jis runner ka lap time sudharna band ho jaaye, wo kuch din baad training badalta hai, phir ruk kar dekhta hai ki badlaav ka kya asar hua. Learning rate ko bhi aise hi sambhal sakte hain, har check ke baad **validation loss** dekh kar.

Ab tak ka `best` loss rakho (pehle check se pehle infinity), ek counter `wait` aur ek counter `resting`, dono shuru mein 0. Har loss ke liye, isi kram mein:

1. Agar $\text{loss} < \text{best} \cdot (1 - \text{gain})$, to ye asli sudhaar hai: ye `best` ban jaata hai, aur `wait` 0 ho jaata hai. Warna `best` waisa hi rehta hai aur `wait` 1 badhta hai.
2. Agar `resting` 0 se zyada hai, to wo 1 ghatta hai aur `wait` 0 ho jaata hai.
3. Agar `wait` ab `patience` se **zyada** hai, to rate kaato: wo $\text{rate} \cdot \text{factor}$ aur `smallest` mein se bada ban jaata hai. Phir `resting` `rest` ban jaata hai aur `wait` 0. Ye tab bhi hota hai jab rate pehle se `smallest` par ho.

Loss `nan` bhi ho sakta hai, jab training thodi der ke liye toot gayi ho. Wo kabhi sudhaar nahi hai.

**`easier_pace(losses, rate, factor, patience, gain, rest, smallest)` likho.** `losses` 1-D float array hai. Do cheezein return karo: float array jisme har check ke **baad** ka rate ho, aur un checks ke numbers ki list, 1 se gin kar, jin par rate sach mein chhota hua.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
