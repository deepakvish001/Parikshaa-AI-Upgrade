Ek ball ke runs ka mean aur variance lautao.

Values $x_i$ (runs, negative bhi ho sakte hain) chances $p_i$ ke saath hain jinka jod 1 hai: ye **distribution** hai.

$$m = \sum_i p_i \cdot x_i$$

$$v = \sum_i p_i \cdot (x_i - m)^2$$

**`runs_mean_and_variance(runs, chance)` likho.** Dono same lambai ke 1-D arrays: `runs` poore numbers, `chance` floats.

**Mean aur variance, isi order me return karo.** Inputs ko mat badalna.

Sirf 0 aur 1 wali values ki table aam case hai, aur ek hi value wali bhi.
