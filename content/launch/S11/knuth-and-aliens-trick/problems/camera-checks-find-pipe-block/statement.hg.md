Ek pipe me `n` joints hain, upar se `1` se `n` tak. Theek ek joint blocked hai. Sirf ek tarah ka sawaal hai: **kya blocked joint, joint `x` par ya usse upar hai?** Koi bhi `x` chun sakte ho, aur agli choice pichhle jawabon par depend kar sakti hai.

Joint `i` `w[i]` baar blocked mila tha. Plan shuru se pehle tay hota hai. Uska **bill** hai: saare joints `i` par jod, `w[i]` guna wo sawaal jo plan poochta hai jab joint `i` blocked ho. Plan tabhi rukta hai jab joint pata chal jaaye.

Plan **kabhi** `h` se zyada sawaal nahi pooch sakta, chahe koi bhi joint blocked ho.

**Sabse chhota possible bill nikaalo**, ya `-1` agar koi plan limit ke andar nahi reh sakta.

Function `leastChecks(n, h, w)` likho (Python aur C me: `least_checks`) jo ye bill lautaye.
