Pathar ki ek purani seedhi pahadi mandir tak jaati hai. Step `i` abhi height `y[i]` par hai, par kuch steps dhans gaye hain. Mistri nayi heights `x` rakhenge taaki har step apne pichhle step se kaafi upar ho:

$$x_{i+1} \ge x_i + \text{rise}_i \quad \text{for } i = 0, \dots, n-2$$

Jis step ka pathar bhaari hai use hilane ka kharch zyada hai. Jitni bhi heights niyam maanti hain, unmein se unhe wo chahiye jinki cost sabse kam ho:

$$C = \frac{1}{2} \sum_i w_i (x_i - y_i)^2$$

Heights negative ho sakti hain, aur sabse achhi row hamesha theek ek hoti hai.

Mandir ye bhi poochta hai ki har niyam kitne ka padta hai. Niyam `i` ki **price** `p[i]` wo rate hai jisse sabse kam mumkin cost $C$ badhti hai jab sirf `rise[i]` ko thoda bada kiya jaaye. Jaise price 3 ka matlab hai ki 0.01 zyada rise par lagbhag 0.03 zyada kharch. Jo niyam jagah bachakar poora hota hai uski price 0 hai. Ye rate hamesha hota hai aur kabhi negative nahi hota.

**`fix_stairs(y, w, rise)` likho.** `y` aur `w` shape `(n,)` ke float arrays hain, sab weights 0 se bade hain, aur `rise` shape `(n - 1,)` ka float array hai jiske numbers 0 ya usse bade hain. `x`, shape `(n,)`, aur `p`, shape `(n - 1,)`, return karo. `n = 1` par arrays `rise` aur `p` khaali hain. Inputs ko mat badalna.

Mistri prices ko saboot ki tarah rakhte hain: unse koi bhi ek baar guzar kar jaanch sakta hai ki isse sasti seedhi nahi hai.
