Validation loss sudharna band ho jaye to learning rate kaato.

Ab tak ka `best` loss (shuru mein infinity), ek counter `wait` aur ek counter `resting` rakho, dono shuru mein 0. Har loss ke liye, is order mein:

1. Agar $\text{loss} < \text{best} \cdot (1 - \text{gain})$ ho to asli sudhaar hai: wo `best` banta hai aur `wait` 0. Warna `best` wahi rehta hai aur `wait` 1 badhta hai.
2. `resting` 0 se zyada ho to 1 ghatta hai aur `wait` 0 ho jaata hai.
3. Ab `wait`, `patience` se **zyada** ho to rate kaato: wo `rate · factor` aur `smallest` mein se bada banta hai. Phir `resting`, `rest` banta hai aur `wait` 0. Rate pehle se `smallest` par ho tab bhi ye hota hai.

Loss `nan` ho sakta hai. Wo kabhi sudhaar nahi.

**`easier_pace(losses, rate, factor, patience, gain, rest, smallest)` likho.** `losses` 1-D float array hai. Har check ke **baad** ke rate ka float array, aur un check numbers ki list (1 se gine) return karo jahan rate sach mein chhota hua.
