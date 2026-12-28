Ek railway station apni bheed ek chhote se computer par ginta hai. Kaam bachane ke liye layer apne channels ko `g` alag counters mein baant deti hai: har counter sirf apne channels dekhta hai. Phir ek shuffle results ko baant deta hai, taaki agli layer ke counters ko mila-jula maal mile.

Photos `x` ka shape `(N, C, H, W)` hai: photo, channel, row, column. Ek layer tuple `(w, b, g)` hai. Uske weights `w` ka shape `(M, C/g, kh, kw)` hai aur `b` mein `M` biases hain. Wo do kaam karti hai.

**1. Group mein sliding.** `C` input channels kram se `g` barabar groups mein katte hain, aur `M` output channels bhi. Group $a$ ka output channel apna kernel sirf group $a$ ke input channels par khiskaata hai: kernel ka channel $c$ input ke channel $a \cdot C/g + c$ se milta hai. Stride 1, chaaron taraf `pad` zeros, flip nahi, aur bias judta hai.

**2. Shuffle.** Ek group mein $m = M/g$ channels hain. Group $a$ ki jagah $c$ wala channel (dono 0 se) yahan jaata hai:

$$\text{old channel } a \cdot m + c \rightarrow \text{new channel } c \cdot g + a$$

Agli layer shuffle kiye hue channels padhti hai.

**`counters_and_shuffle(x, layers, pad)` likho.** Saari layers kram se lagao, sabmein wahi `pad`. Do arrays return karo:

- `out`: aakhri layer aur uske shuffle ke baad ka result, shape `(N, M, oh, ow)`, jahan `M` aakhri layer ka hai.
- `reach`: `(M, C)` shape ke poore numbers, aakhri layer ka `M` aur pehle input ka `C`. Entry 1 hai agar us input channel se us output channel tak groups aur shuffles se hokar koi raasta hai, warna 0. Ye sirf is par tika hai ki channels kaise jude hain. Jo weight ittefaq se 0 hai wo bhi raasta hai.

Inputs ko mat badalna.
