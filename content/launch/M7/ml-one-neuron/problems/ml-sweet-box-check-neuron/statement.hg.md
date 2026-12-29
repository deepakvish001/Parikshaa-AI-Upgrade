Noisy labels wali labelled rows par ek neuron train karo, aur nayi rows ke labels predict karo.

Neuron har row ko weights $w_j$ aur bias $b$ se score deta hai, aur score kam se kam 0 ho to 1 predict karta hai:

$$z = \sum_{j=1}^{d} x_j \cdot w_j + b$$

Har case mein labels bilkul isi form ke ek chhupe rule se bante hain, lekin border ke paas kuch labels idhar udhar hain aur kuch seedhe galat. Columns ke size bahut alag hain, kuch 0.3 ke paas aur kuch 12000 ke paas. Kisi column mein har row mein ek hi number bhi ho sakta hai.

**`check_boxes(X, y, X_new)` likho.** `X` `(n, d)` shape ka float array hai, har labelled box ki ek row, aur `y` mein uske `n` labels hain, 1 (achha) ya 0 (kharab). `X_new` ka shape `(m, d)` hai: unhi units mein nayi rows, halaanki unke averages `X` se alag ho sakte hain.

**Return karo** `m` predictions, har ek 0 ya 1. Jaise chaaho train karo, sirf NumPy se.

**Test tab pass hota hai jab uske kam se kam 90 percent naye boxes sahi hon**, test ke saare cases milakar gine jaate hain. Naye boxes chhupe border ke bahut paas kabhi nahi hote.
