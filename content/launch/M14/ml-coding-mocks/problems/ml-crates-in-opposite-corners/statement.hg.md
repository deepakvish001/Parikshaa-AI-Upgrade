`overlap_table(first, second)` theek karo, jo do cameras ke boxes ka overlap share (IoU) nikaalta hai. Overlap wale boxes ko sahi number aur paas-paas walon ko 0 milta hai, par aamne-saamne ke konon wale door ke do boxes ka share 0 se kaafi upar, kabhi 1 se upar bhi aata hai.

Box `x1 y1 x2 y2` hai: left, top, right, bottom, `x1 ≤ x2` aur `y1 ≤ y2`.

$$\text{share}(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A) + \text{area}(B) - \text{area}(A \cap B)}$$

$A \cap B$ dono ke andar wala hissa hai. Sirf edge ya kone par chhoone wale boxes ka koi area common nahi. Neeche wala 0 ho to share 0.

`first` float array `(m, 4)`, `second` `(n, 4)` hai. **`(m, n)` array return karo**: row `i`, column `j` `first[i]` aur `second[j]` ka share. Inputs ko mat badalna.
