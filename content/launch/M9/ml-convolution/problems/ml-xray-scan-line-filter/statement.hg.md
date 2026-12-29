Signal ko aise filter karo ki har output sirf abhi ki aur pehle ki readings use kare, `dilation` ki doori par.

Filter ke $K$ weights $w_0, w_1, \ldots, w_{K-1}$ aur dilation $d$ hai. Aakhri weight abhi ki reading par hai, usse pehla wala $d$ steps pehle wali par, aur aage. Readings $x_0, x_1, \ldots, x_{n-1}$ ke liye:

$$y_i = \sum_{j=0}^{K-1} w_j \cdot x_{i - d (K - 1 - j)}$$

0 se chhote index wali reading 0 gini jaati hai. **Baad wali reading kabhi use mat karo.**

**`line_filter(signal, weights, dilation)` likho.** `signal` aur `weights` 1-D float arrays hain, `dilation` kam se kam 1 wala whole number. $n$ values $y_0, \ldots, y_{n-1}$ ka 1-D array return karo. Filter poore signal se bhi peeche pahunch sakta hai. Inputs ko mat badalna.
