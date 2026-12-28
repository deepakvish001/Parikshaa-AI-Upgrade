Ek chaukidaar nahar ke gate ko number $x$ par set karta hai (0 aam setting hai, 0 se kam matlab zyada band). Tab gaon $k$ ki pareshani $a_k x + b_k$ hai: kuch gaon gate khulne par pareshan hote hain, kuch band hone par. Chaukidaar sirf sabse pareshan gaon ko dekhta hai:

$$f(x) = \max_k \, (a_k x + b_k)$$

Kono se door $f$ ka ek hi slope hai: jo gaon sabse upar hai uska $a_k$. Kone par kai gaon ek saath sabse upar hote hain, aur $f$ ka koi ek slope nahi hota. Wahan hum poori **slopes ki range** lete hain: har wo slope $g$ jiske saath point $(x, f(x))$ se jaane wali seedhi line **har jagah** $f$ par ya uske neeche rahe. Aise har $g$ ko **subgradient** kehte hain. Jahan $f$ ka ek slope hai, wahan range bas wahi number hai.

**`gate_report(a, b, x)` likho.** `a` aur `b` float arrays hain, length `m`, har gaon ki ek entry. `x` float array hai, length `q`, jo settings jaanchni hain. `q` length ke chaar arrays return karo:

1. sabse badi pareshani $f(x)$;
2. $x$ par range ka sabse chhota slope;
3. $x$ par range ka sabse bada slope;
4. `True` agar minus infinity se infinity tak kisi aur setting ki sabse badi pareshani $f(x)$ se kam nahi hai, warna `False`.

Saare inputs mein zyada se zyada 2 decimals hain, isliye ek hi setting par do alag pareshaniyon mein kam se kam `0.0001` ka farq hota hai. Computer par isse chhota farq sirf rounding hai: jin pareshaniyon ka farq `0.000001` se kam ho unhe **barabar** maano. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
