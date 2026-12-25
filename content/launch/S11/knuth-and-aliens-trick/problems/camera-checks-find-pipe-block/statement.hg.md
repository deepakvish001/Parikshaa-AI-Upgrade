Ek borewell pipe me `n` joints hain, upar se `1` se `n` tak number diye hue. Theek ek joint blocked hai. Plumber camera se ek hi tarah ka sawaal pooch sakta hai: **kya blocked joint, joint `x` par ya usse upar hai?** Wo koi bhi `x` chun sakta hai, aur agli choice pichhle jawabon par depend kar sakti hai.

Purane record ke mutabik joint `i`, `w[i]` baar blocked mila tha. Plumber kaam shuru karne se pehle ek plan likhta hai. Plan ka **bill** hai: saare joints `i` par jod, `w[i]` guna wo sawaal jo plan poochta hai jab joint `i` blocked ho. Plan tabhi rukta hai jab joint pata chal jaaye.

Roshni sirf `h` sawaalon tak rehti hai, isliye plan **kabhi** `h` se zyada sawaal nahi pooch sakta, chahe koi bhi joint blocked ho.

**Sabse chhota possible bill nikaalo**, ya `-1` agar koi plan limit ke andar nahi reh sakta.

Function `leastChecks(n, h, w)` likho (Python aur C me: `least_checks`) jo ye bill lautaye.
