Ek software office me `0` se `n-1` tak number wale `n` developers ko code reviewer ki training deni hai. Training **ek baar me ek developer** ki hoti hai, aur developer `i` ki training `d_i` din leti hai. Wo day 0 se shuru hoti hai aur beech me koi chhutti nahi.

Kuch developers ke **mentors** hain: developer `i` tabhi shuru kar sakta hai jab uske saare mentors trained hon. Mentors bitmask `g_i` me diye hain (bit `j` set hai to developer `j` mentor hai). Mentor ka number hamesha us developer se chhota hota hai.

`m` pull requests intezaar me hain. Pull request `t` ke paas un developers ka bitmask `r_t` hai jo use review kar sakte hain, aur ek number `need_t`, jo 1 ya 2 hai. Wo **us din merge hota hai jis din `r_t` ke `need_t`-ve developer ki training poori hoti hai**.

**Mentor ka niyam maante hue aisa training order chuno ki saare pull requests ke merge days ka jod sabse chhota ho. Wo jod print karo.**

Function `minTotalDays(d, g, need, r)` likho (Python aur C me: `min_total_days`).
