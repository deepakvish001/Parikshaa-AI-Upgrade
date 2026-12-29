Grouped convolution layers lagao, har ek ke baad channels shuffle karo, aur batao ki kaunse inputs kaunse outputs tak pahunch sakte hain.

`x` `(N, C, H, W)` hai. Layer `(w, b, g)` hai: weights `(M, C/g, kh, kw)`, `M` biases `b`, `g` groups.

**1. Grouped convolution.** `C` input channels aur `M` output channels order mein `g` barabar groups mein katte hain. Group $a$ ka output channel sirf input group $a$ dekhta hai: kernel channel $c$, input channel $a \cdot C/g + c$ se milta hai. Stride 1, chaaron taraf `pad` zeros, palte bina, plus bias.

**2. Shuffle.** Har group mein $m = M/g$ channels ho to group $a$ ki jagah $c$ (0 se) wala channel khisakta hai:

$$\text{old channel } a \cdot m + c \rightarrow \text{new channel } c \cdot g + a$$

Agli layer shuffle hue channels padhti hai.

**`counters_and_shuffle(x, layers, pad)` likho.** Saari layers order mein same `pad` se lagao. Return karo:

- `out`: aakhri layer aur uske shuffle ke baad ka result, `(N, M, oh, ow)`, aakhri layer ka `M`;
- `reach`: integers `(M, C)` (aakhri layer ka `M`, pehle input ka `C`): us input channel se us output channel tak groups aur shuffles se raasta ho to 1, warna 0. Ye sirf connections par depend karta hai; 0 wala weight bhi raasta hai.

Inputs ko mat badalna.
