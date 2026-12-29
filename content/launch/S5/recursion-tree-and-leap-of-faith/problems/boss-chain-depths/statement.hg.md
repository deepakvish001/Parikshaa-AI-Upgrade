`n` employees ki ids `1` se `n` hain. `boss[i]` employee `i` ke boss ki id hai, ya `0` agar `i` **top boss** hai. Kai top boss ho sakte hain, aur boss ki id badi bhi ho sakti hai. Kisi se bhi boss follow karte karte top boss milta hi hai.

Top boss ka **level** `1` hai, baaki sab ka `1` + boss ka level. **Har employee ka level print karo, aur doosri line me sabse bada level.**

`levelOf(i)` function likho (Python aur C me: `level_of`): `i` ka level `boss[i]` ke level se 1 zyada hai. Do baaton ka dhyaan rakho:

- Ek chain me saare `100000` employees ho sakte hain. Har ek ke liye poori chain dobara chadhna lagbhag `5 · 10^9` steps hai: `level[i]` pehli baar milte hi store karo aur wahi do.
- Us chain par recursion `100000` calls gehri hoti hai. C++ me 8 MB stack me aa jaati hai. Java me bade stack wale thread me chalao; Python, C aur JavaScript me loop aur apna stack use karo.
