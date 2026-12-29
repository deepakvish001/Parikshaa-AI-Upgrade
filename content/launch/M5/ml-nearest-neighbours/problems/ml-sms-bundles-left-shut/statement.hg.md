Har naye message ka sabse paas wala purana message dhoondho, kam se kam dooriyan nikaal kar, centre aur radius wale bundles ki madad se.

Har message `d` counts ki row hai. Bundle $b$ (`B` mein se) ka **centre** $c_b$ aur poore number ka **radius** $R_b$ hai: uske har message $x$ ke liye

$$\|x - c_b\| \le R_b$$

jahan $\|\cdot\|$ Euclidean length hai. Radius zaroorat se bada ho sakta hai, aur bundle khaali bhi. Naye message $q$ ke liye bundle $b$ ka **floor** hai

$$f_b = \max(0,\ \|q - c_b\| - R_b)$$

Ek $q$ ki search:

1. $q$ se saare `B` centres ki doori nikaalo. Isme `B` dooriyan lagti hain.
2. Bundles ko badhte floor ke kram mein lo; barabar floor mein chhota bundle number pehle.
3. Agle bundle ka floor ab tak ke best message ki doori se **bada** ho to ruk jao: ye aur baad ke saare bundle band rehte hain. Warna use kholo aur $q$ se uske **har** message ki doori nikaalo; khaali bundle ka koi kharcha nahi.

Best message ki doori sabse chhoti hoti hai; barabar paas walon mein sabse chhota index.

**`open_few_bundles(X, bundle, C, R, Q)` likho.** `X` ka shape `(n, d)`, `bundle` ki lambai `n` (har message ka bundle), `C` ka shape `(B, d)`, `R` ki lambai `B`, `Q` ka shape `(m, d)`; sab integer arrays. `m` lambai ke **teen arrays return karo**: sabse paas wale message ka index, uski doori, aur nikaali gayi dooriyon ki ginti, centres samet. Inputs mat badalna.
