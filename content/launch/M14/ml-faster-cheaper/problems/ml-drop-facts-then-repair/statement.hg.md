Ek parcel company ka phone app parcel ke `d` facts se uska delivery time guess karta hai. Row $x$ ka guess $\sum_j w_j x_j$ hai, koi constant nahi judta. `n` jaane hue parcels par weights $w$ ka error mean squared miss hai:

$$E(w) = \frac{1}{n} \sum_{i=1}^{n} \Big( \sum_{j=1}^{d} w_j X_{ij} - y_i \Big)^2$$

Purane phones ko chhota formula chahiye. Un weights se shuru karo jinse $E$ sabse chhota hota hai. Phir `cut` **rounds** karo. Ek round mein:

- Har fact jo abhi use mein hai, use hatane ka socho: uska weight hamesha ke liye 0 ho jaata hai, aur **use mein bache baaki saare weights badal kar** un values par aate hain jinse $E$ phir sabse chhota ho. Is fact ka **rise** hai naya sabse chhota $E$ minus round se pehle ka sabse chhota $E$.
- Sabse chhote rise wala fact hatao. Jo rises sabse chhote se zyada se zyada `0.0000001` upar hain, wo uske barabar maane jaate hain; unmein se **sabse chhote** number wala fact hatao.

**`trim_weights(X, y, cut)` likho.** `X` shape `(n, d)` ka float array hai, `y` lambai `n` ka 1-D float array, aur `cut` 1 se `d` tak hai. Teen cheezein return karo: hataaye gaye facts, jis kram mein gaye (0 se gine hue), har round ka rise, aur aakhri weights, lambai `d` ka array jisme har hataaye fact par 0 ho. Saare facts chale jaayein to saare weights 0 hain. Inputs ko mat badalna.

`X` ke columns hamesha independent hain, isliye sabse achhe weights ek hi hain. Sabse bade cases itne bade hain ki har round mein har fact ke liye model dobara fit nahi kar sakte.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
