Feature map par har box ke liye fixed size ki table do tareekon se banao: RoI pooling (cells tak round) aur RoI align (kabhi round nahi).

`fmap` `(C, H, W)` hai; ek cell `stride` × `stride` pixels ka hai. `boxes` `(R, 4)` rows `x1, y1, x2, y2` **pixels** mein (`x` columns ke saath). Map units mein edge pixel / `stride` hai. Row $r$ ka cell $r$ se $r + 1$ tak hai, beech $r + 0.5$; columns bhi.

**Pooled.** Bahar ki taraf round: pehli row $\lfloor y_1 / \text{stride} \rfloor$, end row $\lceil y_2 / \text{stride} \rceil$ (shamil nahi), columns bhi. $h$ rows ho to `out_h` ka bin $i$ pehli row se $\lfloor i \cdot h / \text{out\_h} \rfloor$ se $\lceil (i + 1) \cdot h / \text{out\_h} \rceil$ se pehle tak rows leta hai; columns `out_w` ke saath waise. Value bin ka **sabse bada** cell hai. Bins cells share kar sakte hain.

**Aligned.** Bina round kiye box ko `out_h` × `out_w` barabar bins mein kaato. Har ek mein `s` × `s` points rakho, har side par $\frac{k + 0.5}{s}$ hisse par, $k = 0, \dots, s - 1$. Point par map ki value aas paas ke chaar cells ke **beech** se linear interpolation se aati hai. Sabse bahar wale beech ke paar ka point pehle sabse paas wali beech line par le aao. Bin ki value uske points ka **mean** hai.

**`region_two_ways(fmap, boxes, stride, out_h, out_w, s)` likho** jo `pooled` aur `aligned`, dono `(R, C, out_h, out_w)`, return kare. Inputs ko mat badalna.
