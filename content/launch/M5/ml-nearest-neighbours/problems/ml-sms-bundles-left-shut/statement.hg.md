Phone purane SMS ko `B` bundles mein rakhta hai. Har message `d` ginti ki ek row hai. Bundle $b$ ka ek **centre** $c_b$ hai aur ek poora number $R_b$, uska **radius**: bundle ka har message $x$ centre se itni distance ke andar hai,

$$\|x - c_b\| \le R_b$$

jahan $\|\cdot\|$ Euclidean lambai hai. Radius zaroorat se bada ho sakta hai, aur bundle khaali bhi ho sakta hai.

Naye message $q$ ke liye sabse paas ka purana message chahiye, par har distance nikaalne ka kharch hai. Bundle $b$ ka koi message $q$ se uske **floor** se zyada paas nahi ho sakta:

$$f_b = \max(0,\ \|q - c_b\| - R_b)$$

Ek $q$ ki search:

1. $q$ se saare `B` centres ki distance nikaalo. Iska kharch `B` distances hai.
2. Bundles ko badhte floor ke kram mein lo; barabar floor chhote bundle number se.
3. Agar agle bundle ka floor ab tak ke best message ki distance se **bada** hai, to ruk jaao: ye bundle aur baad ke sab band rehte hain. Warna use kholo aur $q$ se uske **har** message ki distance nikaalo; khaali bundle ka koi kharch nahi.

Best message sabse kam distance wala hai, aur barabar paas walon mein sabse chhote index wala.

**`open_few_bundles(X, bundle, C, R, Q)` likho.** `X` ki shape `(n, d)` hai, `bundle` ki length `n` (har message ka bundle), `C` ki shape `(B, d)`, `R` ki length `B` aur `Q` ki shape `(m, d)`; sab integer arrays hain. Length `m` ke teen arrays return karo: sabse paas ke message ka index, uski distance, aur nikaali gayi distances ki ginti, centres ko milakar. Inputs ko mat badalna.
