Convolution ke aas paas ki normalisation layers ko **ek** aise convolution se badlo jo har input par wahi output de.

**Levelling layer** $C$ channels wali har channel ka `mean`, `var`, `gain`, `shift` rakhti hai aur channel $c$ ki har value $x$ ko banati hai

$$y = \text{gain}_c \cdot \frac{x - \text{mean}_c}{\sqrt{\text{var}_c + eps}} + \text{shift}_c$$

**Convolution** mein $C_{in}$ input channels, $C_{out}$ output channels aur $G$ groups hain ($G$ dono ko divide karta hai). Dono channels order mein $G$ barabar blocks mein katte hain; block $g$ ka output channel sirf input block $g$ dekhta hai. To `weight` ka shape $(C_{out}, C_{in} / G, H, W)$ hai, aur $(C_{in}, H, W)$ shape ki window $x$ ke liye, $q = C_{in} / G$ aur output channel $o$ ka block $g$ ho to:

$$\text{out}_o = \text{bias}_o + \sum_{j=0}^{q-1} \sum_{a, b} \text{weight}_{o,j,a,b} \cdot x_{g q + j,\ a,\ b}$$

Padding nahi hai.

Model ka hissa ye hai: inputs par levelling layer `before` (**ho bhi sakta hai aur nahi**), convolution (**uska bias gayab ho sakta hai**, tab wo 0 hai), phir outputs par levelling layer `after`, jo hamesha hoti hai.

**`fold_layers(weight, bias, groups, before, after, eps)` likho.** `bias` ki length $C_{out}$ hai ya wo `None` hai. `after` ka shape $(4, C_{out})$ hai, rows `mean`, `var`, `gain`, `shift`; `before` wahi hai $C_{in}$ columns ke saath, ya `None`. Naya weight (purane ke shape mein) aur $C_{out}$ length ka naya bias return karo, groups utne hi. Inputs ko mat badalna.

Program ek window **tumhare** convolution se bhi bhejta hai aur result print karta hai; wo teen layers se milna chahiye.
