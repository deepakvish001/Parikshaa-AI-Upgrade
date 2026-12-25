Board ke paas `n` transformer hain. Har transformer `i` se theek ek signal line bahar jaati hai, transformer `to[i]` tak.

Transformer **safe** hai agar usse nikla signal ek ya zyada lines ke baad wapas usi par aata hai, yani wo kisi loop par hai. Transformer se khud tak ki line bhi ek loop hai.

Inspection se pehle tum **zyada se zyada `k` lines rewire** kar sakte ho. Transformer `i` ki line rewire karne ka matlab hai `to[i]` ko apni pasand ke kisi bhi transformer par badalna, `i` bhi chalega.

**Rewiring ke baad safe transformers ki sabse badi sambhav ginti kya hai?**

Function `mostOnLoops(n, k, to)` likho (Python aur C me: `most_on_loops`) jo ye ginti lautaye.
