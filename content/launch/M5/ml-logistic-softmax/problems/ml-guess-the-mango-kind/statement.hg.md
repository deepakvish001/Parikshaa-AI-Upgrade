Naape hue aamon par multi-class classifier train karo aur naye aamon ki kind, 1 se `K`, guess karo.

Har aam ke `d` measurements hain, bahut alag scales par (weight grams mein, length millimetre mein, sugar percent mein, acid juice ka chhota hissa, wagairah). Har naape aam ki kind expert ne batayi, par mushkil walon par kabhi galat.

**`guess_kinds(X, kind, K, X_new)` likho.** `X` ka shape `(n, d)`, `kind` ka `(n,)` jisme expert ke 1 se `K` tak poore numbers, aur `X_new` ka `(m, d)`. **`m` poore numbers ka array return karo**: har naye aam ka guess, usi kram mein. Inputs mat badalna.

Chapter ka model har kind $k$ ko ek score deta hai aur scores ko chances mein badalta hai:

$$s_k = b_k + w_{k1} x_1 + \dots + w_{kd} x_d, \quad p_k = \frac{e^{s_k}}{e^{s_1} + \dots + e^{s_K}}$$

Bases aur weights kaise nikaalo, ya koi aur model lo, ye tum par hai.

**Bar:** judge ke paas unhi rows par apne dhyaan se bane model ke jawab hain. Naye aam aise chune gaye ki har ek apni kind ka **saaf** case hai. Case tab pass hota hai jab tumhare `m` jawabon mein kam se kam **90%** judge se milein, aur har case pass hona chahiye. Hamesha sabse aam kind bolne se bar paar nahi hota. Naye aam naape hue aamon jaise mix hon ye zaroori nahi; kisi case mein zyadatar ek hi kind ho sakti hai.
