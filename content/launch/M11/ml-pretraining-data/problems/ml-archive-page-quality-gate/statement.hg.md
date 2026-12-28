Ek purane akhbaar ka archive scan ho raha hai taaki ek language model train ho sake. Bahut se scanned page kachra hain: phata hua kona, symbols ki table, ek hi header baar baar chhapa hua. Page andar jaane se pehle paanch jaanch se guzarta hai, **isi kram mein**. Jis pehli jaanch mein page fail ho, wahi uska faisla hai; jo page paanchon paas kare wo rakha jaata hai.

**Word** un characters ki sabse lambi lagataar run hai jo space nahi hain; line mein words ek ek space se alag hain. Maan lo $W$ page ke words ki ginti hai, $C$ words ke andar ke characters ki ginti, $S$ un characters mein se jo English letter ya digit nahi hain unki ginti, $L$ lines ki ginti, $E$ un lines ki ginti jo `...` par khatam hoti hain, aur $R$ un lines ki ginti jo usi page ki kisi **pehle wali** line ke bilkul barabar hain.

1. `short`: $W < 10$.
2. `word-length`: word ki ausat lambai $C / W$ 3 se kam ya 10 se zyada hai, yaani $C < 3W$ ya $C > 10W$.
3. `symbols`: characters ka paanchwa hissa se zyada symbols hain, $5S > C$.
4. `ellipsis`: 30 percent se zyada lines `...` par khatam hoti hain, $10E > 3L$.
5. `repeats`: ek chauthai se zyada lines kisi pehle wali line ko dohrati hain, $4R > L$.

Har mark strict hai: jo page theek mark par ho wo us jaanch mein paas hai.

**`page_verdict(lines)` likho.** `lines` strings ki list hai, ek page ki lines. Pehli fail hui jaanch ka naam return karo, ya `keep`.

Function ke aas paas ka program pages padhta hai aur faisle print karta hai.
