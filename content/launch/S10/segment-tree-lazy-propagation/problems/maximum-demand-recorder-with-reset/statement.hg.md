Range changes ke saath, range ke recorders ne apne aakhri reset se ab tak ka sabse ooncha value batao.

`n` transformers ek line me hain, transformer `i` par load `load[i]`. Har ek ka **recorder** dekha gaya sabse bada load yaad rakhta hai; shuru me wo shuruaati load dikhata hai.

`q` entries hain:

- `1 l r x`: `l` se `r` ka har load `x` se badalta hai (`x` negative ho sakta hai, aur load negative ho sakta hai).
- `2 l r x`: `l` se `r` ka har load theek `x` ho jaata hai.
- `3 l r`: `l` se `r` ke kisi recorder ka sabse ooncha value batao.
- `4 l r`: `l` se `r` ke recorders reset hote hain. Har ek ab apne transformer ka current load dikhata hai aur dobara yaad rakhna shuru karta hai.

**Type 3 ki har entry ka jawab do.**

Function `peakRecorder(n, load, ops)` likho (Python aur C me: `peak_recorder`) jo jawab kram se lautaye.
