Kheton ki satellite photo ko ek **label map** mein badla jaata hai: har pixel ko `0` se `K - 1` tak ka ek class number milta hai (mitti, gehu, paani waghera). Sahi map kisi insaan ne banaya hai. Jahan baadal ne zameen chhupa di, wahan sahi map mein khaas number `ignore` hai, jo kabhi koi class nahi hota.

Pehle har wo pixel hata do jiska **sahi** label `ignore` hai, guess wahan kuch bhi kahe. Sirf bache hue pixels gine jaate hain. Class $c$ ke liye $T_c$ wo gine hue pixels hain jinka sahi label $c$ hai, aur $G_c$ wo gine hue pixels jinhe guess ne $c$ kaha. $|\cdot|$ ka matlab hai "kitne pixels".

$$\text{accuracy} = \frac{\text{counted pixels guessed right}}{\text{counted pixels}}$$

$$\text{IoU}_c = \frac{|T_c \cap G_c|}{|T_c \cup G_c|} \qquad \text{Dice}_c = \frac{2 \cdot |T_c \cap G_c|}{|T_c| + |G_c|}$$

IoU yaani common hissa, bhaag wo sab jo dono mein se koi bhi map dhakta hai. Dice yaani common hisse ka double, bhaag dono sizes ka jod.

**`map_report(truth, guess, K, ignore)` likho.** Dono maps `(H, W)` shape ke integer arrays hain. Paanch cheezein isi kram mein return karo: accuracy, mean IoU, mean Dice, `K` IoU values aur `K` Dice values.

- Jis class ka **dono** maps mein ek bhi gina hua pixel nahi, wo **absent** hai: uska IoU aur Dice `-1` hai, aur wo dono means se bahar rehti hai.
- Jo class sirf ek map mein mile wo absent nahi hai: uska score `0` hai aur wo means mein shaamil hai.
- Agar ek bhi pixel gina nahi gaya, to accuracy aur dono means `0` hain.
