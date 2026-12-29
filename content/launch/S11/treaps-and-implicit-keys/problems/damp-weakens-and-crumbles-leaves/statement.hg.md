Palm leaves ek line me khade hain, aur har patte ki ek **strength** hai. Ye events process karo:

- `1 l r x`: jagah `l` se `r` ke har patte ki `x` strength kam hoti hai. Jis patte ki strength `0` ya usse kam ho jaaye wo **bikhar jaata hai**, hata diya jaata hai, aur line gap bhar deti hai. Batao kitne patte bikhre.
- `2 l r p`: jagah `l` se `r` ke patton ko ek block ki tarah uthao, aur bache hue patton ke pehle `p` ke theek baad rakho.
- `3 p x`: strength `x` wala naya patta pehle `p` patton ke theek baad khada karo.
- `4 l r`: jagah `l` se `r` ke patton ki total strength batao.

Command ke numbers line se bade ho sakte hain:

- Stretch `l` se `r` sirf maujood jagahon ko leta hai. Line me `l` se kam patte hon to stretch khaali hai.
- Agar `p` un patton ki ginti se bada hai jinme wo ginta hai (kind `2` me bache hue), to matlab line ka end.

**Kind `1` aur `4` ke har event ka jawab do.** Function `dampDamage(a, ops)` likho (Python aur C me: `damp_damage`) jo jawab kram se lautaye.
