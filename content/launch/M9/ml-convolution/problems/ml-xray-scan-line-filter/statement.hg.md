Ek X-ray room mein scanner ek ke baad ek reading bhejta hai. Jaise hi koi reading aaye, screen ko usi pal saaf ki hui value dikhani hai. Isliye filter ye reading aur pehle ki readings le sakta hai, par **baad ki kabhi nahi**.

Filter ke paas $K$ weights $w_0, w_1, \ldots, w_{K-1}$ aur ek **dilation** $d$ hai: jo readings wo leta hai wo $d$ kadam ki doori par hoti hain. Aakhri weight hamesha is pal ki reading par baithta hai, usse pehle wala weight $d$ kadam pehle ki reading par, aur aise hi aage. Readings $x_0, x_1, \ldots, x_{n-1}$ ke liye time $i$ par value ye hai

$$y_i = \sum_{j=0}^{K-1} w_j \cdot x_{i - d (K - 1 - j)}$$

Scan shuru hone se pehle ki reading, yaani jiska index 0 se kam ho, 0 maani jaati hai.

**`line_filter(signal, weights, dilation)` likho.** `signal` aur `weights` 1-D float arrays hain, `dilation` kam se kam 1 ka poora number hai. 1-D array return karo jisme $n$ values $y_0, \ldots, y_{n-1}$ hon: theek utni jitni readings hain. Filter poore scan se bhi zyada peeche tak ja sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
