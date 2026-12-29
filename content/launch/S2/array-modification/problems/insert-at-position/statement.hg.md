Nayi value `x` ko `p`-th element banao aur **saari `n + 1` values print karo**.

Values ek line me rakhe `n` paudhon ki heights hain, left se right; 2 same ho sakti hain. Jagah `p` se aage ka har paudha ek jagah right khiskta hai, aur khaali jagah me naya aata hai.

Function `insertAt(a, size, p, x)` likho. Array `a` me `size + 1` boxes hain: pehle `size` me heights aur aakhri khaali. `a` ko **in place** aise badlo ki `x` `p`-th value ban jaaye aur `p`-th se aage ki har value ek box right khiske. Function kuch return nahi karta. Aas-paas ka program saare `size + 1` boxes single spaces ke saath print karta hai.

`p` 1 se ginta hai. `p = 1` left end hai, aur `p = n + 1` har purani value ke baad.
