Kam se kam rise ke saath seedhiyon ki nayi heights sabse kam weighted cost par nikaalo, aur har rule ki price bhi.

Step `i` height `y[i]` par hai. Nayi heights `x` ko ye maanna hai:

$$x_{i+1} \ge x_i + \text{rise}_i \quad \text{for } i = 0, \dots, n-2$$

aur cost sabse kam ho:

$$C = \frac{1}{2} \sum_i w_i (x_i - y_i)^2$$

Heights negative ho sakti hain; theek ek best row hai. Rule `i` ki **price** `p[i]` wo rate hai jisse sabse chhota $C$ badhta hai jab sirf `rise[i]` thoda bada karein: price 3 matlab 0.01 zyada rise lagbhag 0.03 zyada cost. Jis rule me jagah bachi ho uski price 0. Ye rate hamesha hota hai aur kabhi negative nahi.

**`fix_stairs(y, w, rise)` likho.** `y`, `w` shape `(n,)` ke float arrays, saare weights 0 se upar; `rise` shape `(n - 1,)` ka float array, numbers 0 se aage.

**`x` (shape `(n,)`) aur `p` (shape `(n - 1,)`) return karo.** `n = 1` par `rise` aur `p` khaali hain. Inputs ko mat badalna.
