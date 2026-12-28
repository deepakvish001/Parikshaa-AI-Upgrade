Ek X-ray room mein network chhoti stencils seekhta hai jo haddi ki daraaron par nishaan lagati hain. Ek layer apni stencils ko pictures ke batch par chalati hai. Stencil ko behtar banane ke liye hamein jaanna hai ki uske har number ke saath loss kitni tezi se badalta hai.

Pictures `x` ka shape `(N, C, H, W)` hai: pictures, channels, rows, columns. Kernel `w` ka shape `(O, C, kh, kw)` hai: output channels, input channels, rows, columns. Har output channel ka ek bias hai. Pehle har picture ke chaaron taraf zeros ki `p` rows ya columns lagti hain; ise `X` kaho. Kernel dono taraf ek baar mein `s` jagah chalta hai aur **palta nahi** jaata:

$$y[n, o, i, j] = \text{bias}[o] + \sum_{c, a, b} w[o, c, a, b] \cdot X[n, c, s \cdot i + a, s \cdot j + b]$$

Result mein $Ho = \lfloor (H + 2p - kh)/s \rfloor + 1$ rows aur $Wo = \lfloor (W + 2p - kw)/s \rfloor + 1$ columns hain. Jab kadam theek nahi baithta, to `X` ki aakhri rows ya columns kabhi nahi padhi jaati.

Loss $L$ poore batch ke liye ek number hai. Aage ki layers tumhe $g = \partial L / \partial y$ deti hain, jiska shape `(N, O, Ho, Wo)` hai.

**`stencil_gradients(x, w, g, s, p)` likho.** Teen arrays return karo:

- `dw` $= \partial L / \partial w$, shape `w` jaisa;
- `db` $= \partial L / \partial \text{bias}$, shape `(O,)`;
- `dx` $= \partial L / \partial x$, shape `x` jaisa, padding ke bina. Jo jagah kabhi nahi padhi gayi use 0 milta hai.

Batch par sum lo, mean nahi. Bias ki values nahi di gayi hain, kyunki koi jawab un par nirbhar nahi hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
