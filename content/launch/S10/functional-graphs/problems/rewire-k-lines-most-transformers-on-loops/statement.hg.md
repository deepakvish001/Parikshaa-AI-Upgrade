Zyada se zyada `k` lines rewire karo taaki sabse zyada transformers loops par hon.

- `n` transformers. Transformer `i` ki theek ek outgoing line `to[i]` tak hai.
- Transformer **safe** hai agar usse nikla signal wapas usi par aaye, yaani wo loop par ho. Khud tak wali line ek ka loop hai.
- `i` ki line rewire karna matlab `to[i]` ko kisi bhi transformer me badalna, `i` me bhi.

**Rewiring ke baad safe transformers ki sabse badi mumkin ginti batao.**

Function `mostOnLoops(n, k, to)` likho (Python aur C me: `most_on_loops`) jo ye number lautaye.
