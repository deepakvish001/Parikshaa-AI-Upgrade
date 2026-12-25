Ek dye lab me numbered flasks ke `m` racks aur `k` alag dyes hain. Har flask me theek ek dye bharna hai. Racks do sort ke hain:

- sort `1`, ek **line**: `a` flasks ek row me khade hain, aur paas-paas wale flasks padosi hain;
- sort `2`, ek **ring**: `a ≥ 3` flasks gol ghere me khade hain, aur har flask ke do padosi hain.

Bharne ke do niyam hain:

- ek hi rack ke padosiyon ko kabhi same dye nahi milta;
- jo dye ek rack me laga hai wo **kisi aur rack me nahi lagta**.

Ek rack ke jo flasks padosi nahi hain wo same dye le sakte hain. Har dye lagana zaroori nahi.

**Saare flasks bharne ke tareeke gino, modulo `998244353`.** Do tareeke alag hain agar kisi flask ko alag dye mila ho.

Function `countPlans(k, racks)` likho (Python aur C me: `count_plans`) jo ye ginti lautaye; har rack apne sort aur flasks ki ginti se diya hai.
