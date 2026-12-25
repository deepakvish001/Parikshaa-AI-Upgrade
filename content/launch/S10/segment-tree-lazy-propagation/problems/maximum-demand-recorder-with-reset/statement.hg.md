Ek town me `n` transformers ek line me hain. Transformer `i` par abhi `load[i]` units load hai. Har ek par ek **recorder** hai jo ab tak ka sabse bada load yaad rakhta hai. Shuru me recorder shuru ka load dikhata hai.

`q` entries aati hain:

- `1 l r x`: `l` se `r` tak har transformer ka load `x` se badalta hai (`x` negative ho sakta hai, aur rooftop solar wapas bijli bheje to load bhi negative ho sakta hai).
- `2 l r x`: `l` se `r` tak har transformer ka load theek `x` ho jaata hai.
- `3 l r`: `l` se `r` ke recorders me dikh rahi sabse badi value batao.
- `4 l r`: meter reader `l` se `r` ke recorders reset karta hai. Ab har recorder apne transformer ka current load dikhata hai aur dobara yaad rakhna shuru karta hai.

**Type 3 ki har entry ka jawab do.**

Function `peakRecorder(n, load, ops)` likho (Python aur C me: `peak_recorder`) jo jawab kram se lautaye.
