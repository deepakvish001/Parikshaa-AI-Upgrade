Thompson sampling se `k` stalls par `T` rounds khelo: har round mein har stall ki Beta belief se ek number draw karo aur sabse bade wala khelo.

**`play_by_belief(a, b, win, u)` likho.** `a` aur `b` length `k` ke integer arrays hain: stall ki belief, har ek kam se kam 1, shuru se. Wahan jeet par `a` 1 badhta hai, haar par `b` 1. `win` ka shape `(T, k)` hai, `u` 1-D float array hai.

**Ek round.** Har stall ko ek **draw** milta hai. Sabse bade draw wala stall khelo; tie: **sabse chhota number** jeetta hai. Sirf khele gaye stall ka `a` ya `b` badalta hai.

**Draw banana.** Belief $(a, b)$ wala stall `u` ke agle $a + b - 1$ numbers leta hai; uska draw unme **$a$-va sabse chhota** number hai. Ye is curve ko follow karta hai:

$$p(x) \propto x^{a-1} (1 - x)^{b-1}, \quad 0 < x < 1$$

**`u` ka use.** Koi number do baar use nahi hota. Har round mein pehle stall 1 apne numbers leta hai, phir stall 2, stall `k` tak; agla round wahin se aage. `u` mein theek utne numbers hain jitne `T` rounds ko chahiye.

`win[t, i]` 1 hai prize ke liye, 0 kuch nahi, agar round `t` mein stall `i` khela jaaye. Us row ki baaki values dikhi hi nahi, unse koi belief nahi badalni chahiye.

Har round ka stall (**0 se gina**) wala array aur har stall ka aakhri $a / (a + b)$ **return karo**. Inputs ko mat badalna.
