Predicted label map ko sachche map se score karo.

Har pixel ki `0` se `K - 1` tak class hai. Jahan sachche map mein `ignore` ho (kabhi class nahi), pixel chhod do. Class $c$ ke liye $T_c$ gine pixels jo sach mein $c$ hain, $G_c$ gine pixels jinhe $c$ guess kiya; $|\cdot|$ ginti hai.

$$\text{accuracy} = \frac{\text{counted pixels guessed right}}{\text{counted pixels}}$$

$$\text{IoU}_c = \frac{|T_c \cap G_c|}{|T_c \cup G_c|} \qquad \text{Dice}_c = \frac{2 \cdot |T_c \cap G_c|}{|T_c| + |G_c|}$$

**`map_report(truth, guess, K, ignore)` likho.** Dono maps `(H, W)` integer arrays hain. Return karo: accuracy, mean IoU, mean Dice, `K` IoU values aur `K` Dice values.

- **Kisi bhi** map mein gine pixel na ho to class **absent** hai: IoU aur Dice `-1`, dono means se bahar.
- Sirf ek map wali class absent nahi: use `0` milta hai aur wo means mein hai.
- Koi pixel gina hi na jaaye to accuracy aur dono means `0`.
