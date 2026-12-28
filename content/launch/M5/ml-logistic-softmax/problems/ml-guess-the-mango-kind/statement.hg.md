Science fair ke liye school ki ek class ne `K` kism ke aam naape, number 1 se `K` tak. Har aam ke `d` naap hain: weight grams mein, lambaai millimetres mein, sugar percent mein, acid juice ke ek chhote hisse ke roop mein, waghairah. Ek expert ne har naape hue aam ki kism batayi, par mushkil aamon par expert kabhi kabhi galat tha.

**`guess_kinds(X, kind, K, X_new)` likho.** `X` ka shape `(n, d)` hai, usmein naape hue aam hain, har aam ki ek row. `kind` ka shape `(n,)` hai aur usmein expert ki baat hai, 1 se `K` tak ke poore numbers. `X_new` ka shape `(m, d)` hai, usmein naye aam hain, usi tarah naape hue. `m` poore numbers ka array return karo: har naye aam ki kism ka tumhara andaaza, usi kram mein. Inputs ko mat badalna.

Is chapter ka model har kism $k$ ko ek **score** deta hai: ek base $b_k$ plus naapon $x_1, \dots, x_d$ ka weighted sum, jismein weights $w_{k1}, \dots, w_{kd}$ us kism ke apne hain. Phir wo scores ko aise chances $p_k$ mein badalta hai jinka sum 1 ho:

$$s_k = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k = \frac{e^{s_k}}{e^{s_1} + \dots + e^{s_K}}$$

Bases aur weights jitne achhe, expert ki batayi kismon ke chances utne bade. Unhe kaise dhoondna hai, ya koi aur model lena hai, ye tum par hai.

**Ye "bar tak pahuncho" wala problem hai.** Judge ne unhi rows par apna model dhyaan se train kiya hai aur uske paas naye aamon ke jawab hain. Naye aam aise chune gaye hain ki har ek apni kism ka **saaf** case hai. Ek case tab pass hota hai jab tumhare `m` jawabon mein se kam se kam **90%** judge ke jawabon jaise hon, aur har case pass hona chahiye. Hamesha wahi kism bolne se jo sabse zyada baar aayi, bar tak nahi pahunchte.

Ek chetavni: naye aamon ka mishran naape hue aamon jaisa hona zaroori nahi. Kisi case mein naye aam zyada tar ek hi kism ke ho sakte hain.
