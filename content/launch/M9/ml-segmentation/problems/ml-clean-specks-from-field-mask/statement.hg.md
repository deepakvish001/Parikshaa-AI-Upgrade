Ek model gehu ke pixels par 1 aur baaki sab par 0 lagata hai. Uske mask mein akele dhabbe aur chhote chhed hain. Dono ko mask par ek chhota pattern chala kar saaf karte hain, jise **element** kehte hain: `h` rows aur `w` columns ki 0 aur 1 wali table. Sirf uske 1 wale cells ka matlab hai. Table ka ek cell, **anchor** `(a, b)` (row, column, ginti 0 se), batata hai ki element kahan baitha hai. Anchor wala cell khud 0 bhi ho sakta hai.

Do steps hain. Dono usi size `H × W` ka naya mask banate hain, aur har pixel **purane** mask se tay hota hai.

- **`E`, erosion.** Anchor ko pixel `(r, c)` par rakho. Naya pixel tabhi 1 hai jab element ka **har** 1 wala cell purane mask ke 1 par pade.
- **`D`, dilation.** Anchor ko purane mask ke **har** 1 par baari baari rakho, aur element ke har 1 wale cell ke neeche 1 paint karo. Naya pixel 1 hai agar wo kam se kam ek baar paint hua.

Yaani element ka cell `(i, j)` pixel `(r + i - a, c + j - b)` par padta hai.

**Border rule.** Mask ke bahar ke saare pixels ki value `edge` hai, jo 0 ya 1 hai, har taraf aur har step se pehle. `edge = 1` par bahar ke pixels dono steps ke liye 1 hain: erosion unpar tik sakta hai, aur dilation mein unpar bhi thappa lagta hai aur wo andar paint kar sakte hain.

`ED` ko opening kehte hain, ye dhabbe hatata hai. `DE` ko closing kehte hain, ye chhote chhed bharta hai.

**`clean_mask(mask, element, anchor, steps, edge)` likho.** `mask` aur `element` 0 aur 1 ke integer arrays hain, `anchor` jodi `(a, b)` hai, aur `steps` `E` aur `D` letters ki string hai, jo baayein se daayein chalti hai. Aakhri mask `(H, W)` shape ke 0 aur 1 wale array mein return karo. Inputs ko mat badalna.
