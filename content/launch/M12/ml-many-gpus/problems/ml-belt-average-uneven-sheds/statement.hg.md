Ek model `k` **sheds** mein train hota hai jo conveyor belts se jude hain. Data ki rows kram se baanti jaati hain: pehli `sizes[0]` rows shed 0 ko, agli `sizes[1]` rows shed 1 ko, aur aise hi aage. Kisi shed ko ek bhi row na mile, ye bhi ho sakta hai.

Kuch rows ka target kaam ka nahi hai. Aisi row mein `keep = 0` hai: uski ginti kahin nahi honi chahiye, uska `y` kuch bhi kahe. Baaki har row mein `keep = 1` hai.

Model hai $\hat{y} = x \cdot w$. Sab sheds ki `keep = 1` wali saari $N$ rows par loss aur ek training step ye hain

$$\text{loss}(w) = \frac{1}{N} \sum (x \cdot w - y)^2 \qquad w \leftarrow w - \text{lr} \cdot \nabla \text{loss}(w)$$

Editor ka program har shed se ek report bhejta hai aur belt par reports ko jodta hai. Jab har shed mein kaam ki rows barabar hoti hain, to wo **ek bade shed** wale run se milta hai jismein saari rows ek saath hain. Baaki runs mein weights khisakte jaate hain, har step par aur zyada, aur jo loss print hota hai wo bhi galat hai.

**`train(X, y, keep, sizes, w, lr, steps)` ko theek karo** taaki wo hamesha ek bade shed se mile. Ye `w` se `steps` training steps leta hai aur naye weights aur **unhi naye weights par** loss return karta hai. Helper `shed_report` sahi hai aur waisa hi reh sakta hai. Agar ek bhi row kaam ki nahi, to weights nahi hilte aur loss 0 hai. Inputs ko mat badalna.

`X` ka shape `(n, d)` hai; `y` aur `keep` ka shape `(n,)`; `w` ka shape `(d,)`.
