Har scanned page ko training data me jaane se pehle paanch quality filters se check karo. Unhe **isi order me** lagao: page jis pehle check me fail ho wahi uska verdict hai; paanchon pass karne wala page rakha jaata hai.

**Word** un characters ka sabse lamba run hai jo space nahi; line me words single spaces se alag hain. $W$ page ke words ki ginti, $C$ words ke andar ke characters ki ginti, $S$ un characters ki ginti jo English letter ya digit nahi, $L$ lines ki ginti, $E$ `...` par khatam hone wali lines ki ginti, aur $R$ un lines ki ginti jo usi page ki kisi **pehli** line ke bilkul barabar hain.

1. `short`: $W < 10$.
2. `word-length`: mean word length $C / W$ 3 se neeche ya 10 se upar, yaani $C < 3W$ ya $C > 10W$.
3. `symbols`: paanchve hisse se zyada characters symbols hain, $5S > C$.
4. `ellipsis`: 30 percent se zyada lines `...` par khatam hoti hain, $10E > 3L$.
5. `repeats`: chauthai se zyada lines pehli line ko dohrati hain, $4R > L$.

Har mark strict hai: bilkul mark par baitha page wo check pass karta hai.

**`page_verdict(lines)` likho.** `lines` strings ki list hai, ek page ki lines. Pehle fail hue check ka naam return karo, ya `keep`.

Function ke aas paas ka program pages padhta hai aur verdicts print karta hai.
