Diye structuring **element** se erosion aur dilation karke 0/1 mask saaf karo.

Element `h` × `w` ki 0/1 table hai; sirf uske 1 cells matter karte hain. **Anchor** `(a, b)` (0 se) batata hai ki wo kahan baithta hai aur khud 0 ho sakta hai. Har step naya `H × W` mask banata hai, har pixel **purane** se tay hota hai.

- **`E`, erosion.** Anchor pixel `(r, c)` par ho, to naya pixel tabhi 1 jab element ka **har** 1 cell kisi 1 par ho.
- **`D`, dilation.** Anchor ko purane mask ke **har** 1 par rakho aur element ke har 1 cell ke neeche 1 paint karo. Kam se kam ek baar paint hua pixel 1 hai.

Element cell `(i, j)` pixel `(r + i - a, c + j - b)` par padta hai.

**Border rule.** Bahar ke saare pixels ki value `edge` (0 ya 1) hai, har taraf, har step se pehle. `edge = 1` par erosion un par tik sakta hai, aur dilation mein wo bhi stamp hote hain aur andar paint kar sakte hain.

`ED` opening hai (dhabbe hataati hai), `DE` closing (chhed bharti hai).

**`clean_mask(mask, element, anchor, steps, edge)` likho.** `mask`, `element` 0/1 integer arrays hain, `anchor` `(a, b)`, `steps` `E` aur `D` ki string jo left se right lagti hai. Final 0/1 mask `(H, W)` return karo. Inputs ko mat badalna.
