Ek flat dhoondhne wali app ke paas flats ki table hai. Har flat $d$ numbers ki ek row $x$ hai (size, floor wagairah) aur uska mahine ka kiraya $y$ hazaar rupaye mein hai. Sahi kiraya ek rule $w \cdot x + b$ par chalta hai, upar se thoda mol-bhaav. Par das mein se ek row tak bekaar ho sakti hai: kisi ne likhne mein galti kar di, aur table mein kiraya bahut zyada ya bahut kam hai.

App aisi cost use karti hai jo `tube` ($\epsilon$) tak ki har chook maaf karti hai aur sirf uske upar ka hissa ginti hai:

$$\text{cost}(w, b) = \sum_{i=1}^{n} \max(0,\ |y_i - (w \cdot x_i + b)| - \epsilon)$$

**`fair_rents(X, y, tube, X_new)` likho.** `X` ka shape `(n, d)` hai, `y` ka `(n,)` aur `X_new` ka `(q, d)`. `X` aur `y` se rule seekho, aur `X_new` ki har row ke liye apna kiraya ek 1-D array mein usi kram mein return karo. Inputs ko mat badalna.

**Ye "reach the bar" problem hai.** Tumhare kiraye $p_j$ ka har digit milna zaroori nahi, aur koi bhi tareeka chalega. Judge ke paas apne rule ke kiraye $r_j$ hain; us rule ki upar wali cost inhi rows par sabse kam hai. Case tab pass hai jab tumhari average chook zyada se zyada do tube ho:

$$\frac{1}{q}\sum_{j=1}^{q} |p_j - r_j| \le 2\,\epsilon$$

Har case pass hona chahiye. Columns ke size bahut alag hain: ek 2000 tak ja sakta hai aur doosra sirf 5 tak. Sabse kam **squared** chook wali aam line is bar tak nahi pahunchti.
