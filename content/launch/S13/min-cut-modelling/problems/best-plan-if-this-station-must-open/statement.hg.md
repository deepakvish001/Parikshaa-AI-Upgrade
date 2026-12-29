**`1` se `n` tak har station `i` ke liye us plan ki sabse badi value batao jisme station `i` khulta hai.** Station `i` khule to `value[i]` lakh rupaye laata hai, nuksaan ho to negative.

`m` conditions hain. `u w` yaani station `u` tabhi khulega jab station `w` bhi khule. Conditions judti jaati hain, aur do stations ek doosre ko chahiye bhi ho sakte hain.

**Plan** stations ka wo set hai jo koi condition na tode; uski value uske values ka sum hai. Khaali set bhi plan hai, value `0`.

Har `i` alag sawaal hai: sirf `i` zaroori hai, baaki khul bhi sakte hain, chhoot bhi. Aisa plan hamesha hota hai, aur jawab negative ho sakta hai.

`forcedPlans(n, value, needs)` likho (Python aur C me: `forced_plans`) jo `n` jawab lautaye.
