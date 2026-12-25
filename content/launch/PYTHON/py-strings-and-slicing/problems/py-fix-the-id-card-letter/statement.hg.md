School office student ke ID code ka **har version** rakhta hai, aur koi purana version kabhi edit nahi hota. Version `0` pehla code hai. Har correction koi purana version `v`, ek position `p` aur naya character `c` chunta hai, aur ek **naya version** banata hai, jiska number `1`, `2`, `3` aise chalta hai.

**Function `change_letter(code, p, c)` likho** jo `code` ki ek copy return kare jisme position `p` wala character `c` se badal diya ho. Positions `0` se shuru hoti hain. Negative `p` ant se ginta hai, to `-1` aakhri character hai. Position **valid** hai agar `-n ≤ p < n`, jahan `n` `code` ki length hai. `p` valid na ho to code bina badle return karo.

Function ke aas paas ka program likha hua hai. Wo har naya version print karta hai, aur ant mein version `0` print karta hai.
