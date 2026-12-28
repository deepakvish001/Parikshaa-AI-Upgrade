**Neuron** neural network ka sabse chhota hissa hai. Wo kuch numbers leta hai aur unse ek number banata hai. Har number ka apna **weight** hota hai, jo batata hai ki wo number kitna maayne rakhta hai. Neuron har number ko uske weight se multiply karta hai, sabko jodta hai, aur ant mein ek aur tay number jodta hai, jise **bias** kehte hain.

Nashik ke ek dance contest mein judge Meenal apne score cards ke liye yahi niyam lagati hai. Ek card ke marks $x_1, \dots, x_d$ hon, to:

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

Yahan $d$ ek card ke marks ki ginti hai, $w_j$ mark number $j$ ka weight hai, $b$ bias hai aur $z$ card ka total hai. Weight negative bhi ho sakta hai: tab wo mark total ko neeche kheenchta hai.

**`card_totals(X, w, b)` likho.** `X` whole numbers ka array hai, shape `(n, d)`, har card ke liye ek row. `w` float array hai, shape `(d,)`, aur `b` ek float hai. Shape `(n,)` ka array return karo: har card ka total, rows ke hi kram mein.

Function ke aas paas ka program cases padhta hai aur totals print karta hai.
