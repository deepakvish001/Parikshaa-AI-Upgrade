Rangers ne ek meadow ko `n` lakdi ke posts se ghera hai. Posts ek **convex** polygon ke corners hain, counter-clockwise diye gaye, aur har post integer coordinates wale point par hai. Meadow ke **har** integer point par meethi ghaas ka ek gucchha ugta hai.

Do haathi jhund meadow ko baantenge. Ek ranger do aise posts ke beech seedhi rassi baandhega jo **padosi nahi** hain. Rassi meadow ko do hisson me kaatti hai, har jhund ka ek. Jhund ko sirf apne hisse ke **strictly andar** wale gucchhe milte hain: fence ya rassi par pada gucchha koi nahi khata.

Rassi **fair** hai agar dono hisson ke gucchhon ki ginti me farak `d` se zyada nahi.

**Fair rassiyan gino.** Post `i` aur `j` ke beech ki rassi wahi hai jo `j` aur `i` ke beech ki.

Function `fairRopes(n, x, y, d)` likho (Python aur C me: `fair_ropes`) jo ye ginti lautaye.
