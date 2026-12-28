Apne sabse neeche point ke paas loss ek katore jaisa dikhta hai jiski curvatures $h_1, \ldots, h_n$ hain, koi bhi negative nahi:

$$f(x) = \frac{1}{2} \sum_i h_i x_i^2$$

Ek fixed step size $\eta > 0$ wala gradient descent $x \leftarrow x - \eta \nabla f(x)$ dohrata hai. Start pata nahi, bas itna ki wo unit ball mein hai, $\sum_i x_i^2 \le 1$. $F_k$ un saare starts mein `k` steps ke baad ka sabse bada loss hai.

Ek step size ka **count** wo sabse chhota poora number $k \ge 0$ hai jisse loss neeche ho **aur neeche hi rahe**: $F_k \le \text{eps}$, aur har $j > k$ ke liye bhi $F_j \le \text{eps}$. Aisa koi `k` na ho to count `-1` hai.

**`steps_until_low(h, etas, eps)` likho.** `h` aur `etas` length `n` aur `q` ke 1-D float arrays hain. Do cheezein return karo: `best`, wo sabse chhota count (`-1` nahi) jo koi bhi step size $\eta > 0$ de sakta hai, aur `etas` ke har step size ke count ka integer array. Counts ek billion se bade ho sakte hain. Inputs ko mat badalna.
