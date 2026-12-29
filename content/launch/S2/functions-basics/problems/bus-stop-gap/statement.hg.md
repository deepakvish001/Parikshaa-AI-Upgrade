Ek seedhe highway ke stops par km markers hain. Depot ke east wale markers positive, jaise `12`, aur west wale **negative** hain: `-4` matlab marker `0` se `4` km west. Tumhe `t` tickets milte hain, har ek me do stops ke markers `x` aur `y`. **Har ticket ke liye dono stops ke beech ka distance km me print karo.**

Ek function `absDiff(x, y)` likho jo `x` aur `y` ke beech ki doori lautaye. `if` khud likho: library ka `abs` use mat karo. Doori **kabhi negative nahi** hoti, aur agar dono stops ka marker ek hi ho, to wo `0` hai.

Har marker `-2·10^9` aur `2·10^9` ke beech hai, isliye wo 32-bit `int` me aa jaata hai. Par dono stops `4·10^9` km tak door ho sakte hain, jo 32-bit `int` me nahi aata. C++ aur C me `long long`, aur Java me `long` use karo.
