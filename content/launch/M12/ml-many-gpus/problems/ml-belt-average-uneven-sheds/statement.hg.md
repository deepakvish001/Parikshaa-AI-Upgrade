**`train(X, y, keep, sizes, w, lr, steps)` theek karo** taaki `k` machines (**sheds**) par training hamesha ek badi machine se mile. Abhi weights har step ke saath zyada hatte hain, aur printed loss bhi galat hai; sirf tab milta hai jab har shed me usable rows barabar hon.

Rows order me baanti jaati hain: pehli `sizes[0]` rows shed 0 ko, agli `sizes[1]` shed 1 ko, aur aage. Kisi shed ko koi row na mile, ye ho sakta hai. `keep = 0` wali row kahin nahi ginni chahiye, uska `y` kuch bhi ho; baaki har row me `keep = 1`.

Model $\hat{y} = x \cdot w$ hai. Saare sheds ki `keep = 1` wali saari $N$ rows par:

$$\text{loss}(w) = \frac{1}{N} \sum (x \cdot w - y)^2 \qquad w \leftarrow w - \text{lr} \cdot \nabla \text{loss}(w)$$

Program har shed se ek report bhejta hai aur reports jodta hai. Helper `shed_report` sahi hai aur waisa hi reh sakta hai.

`train` `w` se `steps` training steps leta hai aur naye weights aur **un naye weights par** loss return karta hai. Koi row usable na ho to weights nahi hilte aur loss 0 hai. Inputs ko mat badalna. `X` ki shape `(n, d)` hai; `y`, `keep` ki `(n,)`; `w` ki `(d,)`.
