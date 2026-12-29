Score a predicted label map against the true one.

Every pixel has a class from `0` to `K - 1`. Where the true map holds `ignore` (never a class), drop the pixel. For class $c$, $T_c$ are counted pixels truly $c$, $G_c$ counted pixels guessed $c$; $|\cdot|$ is how many.

$$\text{accuracy} = \frac{\text{counted pixels guessed right}}{\text{counted pixels}}$$

$$\text{IoU}_c = \frac{|T_c \cap G_c|}{|T_c \cup G_c|} \qquad \text{Dice}_c = \frac{2 \cdot |T_c \cap G_c|}{|T_c| + |G_c|}$$

**Write `map_report(truth, guess, K, ignore)`.** Both maps are `(H, W)` integer arrays. Return: accuracy, mean IoU, mean Dice, the `K` IoU values and the `K` Dice values.

- A class with no counted pixel in **either** map is **absent**: IoU and Dice `-1`, left out of both means.
- A class in only one map is not absent: it scores `0` and is in the means.
- With no counted pixel at all, accuracy and both means are `0`.
