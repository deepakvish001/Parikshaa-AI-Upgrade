Construction yard par ek flat steel plate grid par padi hai. Plate ek **convex polygon** hai jiske `n` corners hain, sab integer points par, counterclockwise order me. Har integer point par ek drill mark hai.

Gas cutter theek **ek seedha cut ek corner se doosre aise corner tak** lagata hai jo uska padosi nahi hai. Isse do pieces bante hain. Cut par pada mark jal jaata hai. Plate ke bahari edge wala mark bekaar hai. Isliye piece ki keemat sirf uske **strictly andar** wale marks hain.

**Saare possible cuts me se, dono pieces ke strictly andar wale marks ki ginti ka sabse chhota difference batao.**

Function `evenCut(xs, ys)` likho (Python aur C me: `even_cut`), jahan corner `k` `(xs[k], ys[k])` par hai.
