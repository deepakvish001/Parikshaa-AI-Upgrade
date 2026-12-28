Ek tailor kuch sizes mein shirts silta hai aur har shirt par `d` cheezein naapta hai: chest, sleeve, collar waghairah. Chaudi chest ke saath lambi sleeves aam baat hai. Patli chest ke saath lambi sleeves nahi. Isliye aam shirt se seedhi doori theek nahi hai: use nahi pata ki kaunse naap saath badhte hain.

`d` rows aur `d` columns ka ek square table $M$ ye baat jaanta hai. Ye covariance matrix ka inverse hai, aur ye **diya hua** hai: tumhe nikaalna nahi hai. Jis shirt ke naap $x$ hain aur jiske size ke aam naap $c$ hain (uska centre), uski **oddness** ye hai:

$$\text{odd}(x) = \sqrt{\sum_{i} \sum_{j} (x_i - c_i) \cdot M_{ij} \cdot (x_j - c_j)}$$

jahan $i$ aur $j$ dono naapon par chalte hain. Jab $M$ ke diagonal par 1 aur baaki jagah 0 ho, to ye seedhi doori hi hai.

**`odd_shirt(shirts, size, centres, m)` likho.** `shirts` ka shape `(n, d)` hai. `size` 1-D integer array hai: shirt `r` size `size[r]` ki hai, aur uska centre `centres` ki wahi row hai, jiska shape `(g, d)` hai. `m` wahi table hai, shape `(d, d)`, sab sizes ke liye ek hi. Sabse odd shirt ka row number (0 se ginti) aur sabhi `n` oddness values ka 1-D array return karo. Jin shirts ki oddness sabse badi oddness se `0.000000001` ke andar hai, wo barabar odd maani jaati hain: unmein se **sabse chhota** row number lo. Inputs ko mat badalna.

`n` 20000 tak ho sakta hai. `n` rows aur `n` columns ke table ko 3 GB se zyada chahiye, aur judge 256 MB deta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai. Agar tumne koi input badla, to wo `the inputs were changed` line bhi print karta hai, aur jawab galat hai.
