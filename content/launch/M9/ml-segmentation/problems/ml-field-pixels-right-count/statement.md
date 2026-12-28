A satellite photo of farmland is turned into a **label map**: every pixel gets a class number from `0` to `K - 1` (soil, wheat, water and so on). A person has drawn the true map. Where a cloud hid the ground, the true map holds the special number `ignore`, which is never one of the classes.

First throw away every pixel whose **true** label is `ignore`, whatever the guess says there. Only the pixels that are left are counted. For a class $c$ let $T_c$ be the counted pixels whose true label is $c$, and $G_c$ the counted pixels guessed as $c$. The bars $|\cdot|$ mean "how many pixels".

$$\text{accuracy} = \frac{\text{counted pixels guessed right}}{\text{counted pixels}}$$

$$\text{IoU}_c = \frac{|T_c \cap G_c|}{|T_c \cup G_c|} \qquad \text{Dice}_c = \frac{2 \cdot |T_c \cap G_c|}{|T_c| + |G_c|}$$

IoU is the shared part over everything either map covers. Dice is twice the shared part over the two sizes added.

**Write `map_report(truth, guess, K, ignore)`.** Both maps are integer arrays of shape `(H, W)`. Return five things in this order: the accuracy, the mean IoU, the mean Dice, the `K` IoU values and the `K` Dice values.

- A class with no counted pixel in **either** map is **absent**: its IoU and Dice are `-1`, and it is left out of both means.
- A class found in only one of the maps is not absent: it scores `0` and is part of the means.
- If no pixel is counted at all, the accuracy and both means are `0`.
