**`wrong_slips(cans, written)` likho.** `cans` shape `(f, k)` ka `float64` array hai: `f` kisaanon me har ek ke `k` cans ke litres, zyada se zyada do decimal. `written` shape `(f,)` ka `float64` array hai: har parchi par likha total. Shape `(f,)` ka `bool` array return karo jo wahan `True` ho jahan cans ka asli total aur likha total alag hain.

Computer decimals jodne me chhoti si galti karta hai, isliye **do totals ko barabar maano jab unka fark `0.001` litre se kam ho**. Asli galti hamesha kam se kam `0.01` litre ki hoti hai.

Inputs ko mat badlo. Program galat parchi wale kisaanon ke number print karta hai.
