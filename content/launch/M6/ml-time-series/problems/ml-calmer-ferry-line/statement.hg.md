Ek ferry ghat har din apne passengers ginta hai. Kachchi line upar neeche uchhalti hai, isliye manager ko do shaant lines chahiye, aur ek number jo bataye ki har line kitni shaant hai.

$x_t$ din $t$ ki ginti hai, din 0 se shuru.

- **Even line** $a_t$ pichhle `window` dinon ka mean hai, din $t$ bhi shaamil. Shuru mein jab itne din nahi hote, to jitne din hain unka mean.
- **Fading line** $s_t$ ki shuruaat $s_0 = x_0$ se hai. Uske baad wo nayi ginti ki taraf raaste ka `alpha` hissa chalti hai:

$$s_t = \alpha \cdot x_t + (1 - \alpha) \cdot s_{t-1}$$

Kisi line ka **wobble** uske rozana kadmon ke size ka mean hai. $n$ dinon ki line $v$ ke liye:

$$\text{wobble}(v) = \frac{1}{n - 1} \sum_{t=1}^{n-1} |v_t - v_{t-1}|$$

Ek din ki line ka wobble 0 hai.

**`calm_lines(count, window, alpha)` likho.** `count` poore numbers ka 1-D array hai. Even line, fading line, even line ka wobble aur fading line ka wobble, isi kram mein return karo. Dono lines 1-D float arrays hain jinme `count` jitni values hain. Input ko mat badalna.
