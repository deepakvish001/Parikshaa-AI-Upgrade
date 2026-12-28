Ek metro train tunnel mein jaati hai aur signal chala jaata hai. Aakhri pal mein hume uski jagah, uski speed (jagah ka first derivative), speed kitni tezi se badal rahi thi (second derivative), aur aise hi aage pata tha. `d` second baad train kahan hai?

Order 0 ka andaza kehta hai "jahan thi wahin hai". Order 1 ka andaza speed ka asar jodta hai. Har agla order ek aur derivative jodta hai. Aakhri pal ki value aur derivatives $f_0, f_1, \dots, f_K$ hon, to order $k$ ka andaza $d$ ka wo ek polynomial hai jiski degree zyada se zyada $k$ hai aur jiski value aur pehle $k$ derivatives $d = 0$ par theek $f_0, f_1, \dots, f_k$ hain. $k = 2$ ke liye ye hai

$$f_0 + f_1 \cdot d + \frac{f_2 \cdot d^2}{2}$$

**`step_by_step_guess(derivs, d, truth, tol)` likho.** `derivs` shape `(K+1,)` ka `float64` array hai jisme $f_0$ se $f_K$ tak hain. `d` negative (peeche dekhna) ya 0 bhi ho sakta hai. `truth` wo jagah hai jahan train sach mein mili.

Do cheezein return karo: shape `(K+1,)` ka array jisme order 0, 1, …, K ke andaze hon, aur sabse chhota order jiska andaza `truth` se kisi bhi taraf zyada se zyada `tol` door ho. Koi order itna paas na ho to uski jagah `-1` return karo. `derivs` ko mat badalna.
