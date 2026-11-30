Ek puzzle state me ek bahut lamba highway poorab aur pashchim ki taraf jaata hai. Bus depot km marker `0` par hai. Poorab ke stops ke markers positive hain, jaise `12`. Pashchim ke stops ke markers **negative** hain, jaise `-4`, jiska matlab depot se `4` km pashchim.

Pooja highway ki buses me tickets check karti hai. Kiraya is par tikta hai ki passenger kitni door jaata hai, isliye har ticket ke liye use do stops ke beech ki doori chahiye.

Tumhe `t` tickets milte hain. Har ticket me do stops ke markers `x` aur `y` hain. **Har ticket ke liye dono stops ke beech ki doori km me print karo.**

Ek function `absDiff(x, y)` likho jo `x` aur `y` ke beech ki doori lautaye. `if` khud likho: library ka `abs` use mat karo. Doori **kabhi negative nahi** hoti, aur agar dono stops ka marker ek hi ho, to wo `0` hai.

Har marker `-2·10^9` aur `2·10^9` ke beech hai, isliye wo 32-bit `int` me aa jaata hai. Par dono stops `4·10^9` km tak door ho sakte hain, jo 32-bit `int` me nahi aata. C++ aur C me `long long`, aur Java me `long` use karo.
