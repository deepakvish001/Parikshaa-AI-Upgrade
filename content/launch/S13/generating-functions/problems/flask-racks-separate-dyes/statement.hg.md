**`m` racks ke saare flasks ko `k` dyes se bharne ke tareeke gino, modulo `998244353`.** Har flask me theek ek dye. Rack do sort ke hain:

- sort `1`, ek **line**: `a` flasks ek row me; paas-paas wale padosi hain;
- sort `2`, ek **ring**: `a ≥ 3` flasks gol ghere me; har ek ke do padosi.

Niyam:

- ek rack ke padosiyon ko kabhi same dye nahi milta;
- ek rack me laga dye **kisi aur rack me nahi lagta**.

Ek rack ke jo flasks padosi nahi, wo same dye le sakte hain. Har dye lagana zaroori nahi. Do tareeke alag hain agar kisi flask ko alag dye mila ho.

`countPlans(k, racks)` likho (Python aur C me: `count_plans`) jo ye ginti lautaye; har rack sort aur flasks ki ginti se diya hai.
