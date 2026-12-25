Gaon ki dairy mein `f` kisaanon mein se har ek hafte mein `k` cans doodh daalta hai. Ek can ke litres mein zyada se zyada do decimal hote hain. Clerk kisaan ki parchi par hafte ka total haath se likhta hai, wo bhi do decimal tak. Tumhe galat parchiyan dhundni hain.

**`wrong_slips(cans, written)` likho.** `cans` shape `(f, k)` ka `float64` array hai aur `written` shape `(f,)` ka `float64` array. Shape `(f,)` ka `bool` array return karo jo wahan `True` ho jahan parchi galat hai: kisaan ke cans ka asli total aur likha total alag hain. Computer decimals jodne mein chhoti si galti karta hai, isliye **do totals ko barabar maano jab unka fark `0.001` litre se kam ho**. Asli galti hamesha kam se kam `0.01` litre ki hoti hai.

Inputs ko badalna nahi hai. Program galat parchi wale kisaanon ke number print karta hai.
