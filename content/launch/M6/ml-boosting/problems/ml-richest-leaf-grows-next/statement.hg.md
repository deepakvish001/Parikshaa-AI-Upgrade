Ek farm office apne yield tree mein sirf kuch hi leaves rakh sakta hai, isliye ye maayne rakhta hai ki agli kaunsi leaf khule. Har leaf apne kheton ki mean yield batati hai, aur tree ka **error** saare kheton par $(y_i - \text{leaf ka mean})^2$ ka sum hai, jahan $y_i$ khet `i` ki yield hai. Leaf kholne ka matlab hai use uske sabse achhe cut par do mein kaatna. Us cut ka **gain** ye hai ki error kitna gira.

Function `best_cut(X, y, rows, low)` diya hua hai. Integer array `rows` ke kheton ke liye wo `(gain, feature, threshold)` return karta hai; dono nayi leaves ko kam se kam `low` khet milte hain. Agar kisi cut ka gain `1e-9` se upar nahi, to wo `(0.0, -1, 0.0)` return karta hai.

Tree ek leaf se shuru hota hai, node `0`, jismein saare khet hain. Har khuli leaf se do naye nodes bante hain. Unhe agle do khaali numbers milte hain, pehle left wale ko (`X[i, feature] <= threshold`), phir right wale ko. Do styles hain:

- `"richest"`: hamesha poore tree mein **sabse bade gain** wali leaf kholo. Sabse bade gain se `1e-9` se kam farq wale gains barabar maane jaate hain: sabse chhota node number kholo.
- `"level"`: leaves ko upar se **level dar level** kholo, aur ek level ke andar left se right.

Jis leaf ka koi cut nahi, wo kabhi nahi khulti; style baaki leaves ke saath aage badhta hai. Badhna tab rukta hai jab tree mein `budget` leaves ho jaayein, chahe level ke beech mein, ya jab koi leaf khul na sake.

**`grow(X, y, budget, low, style)` likho.** `X` ka shape `(n, d)` hai. `(opened, place)` return karo: khule nodes ke numbers ki list, kholne ke kram mein, aur ek integer array jismein har khet ki aakhri leaf ka number ho. Inputs ko mat badalna.

Function ke aas paas ka program har case par dono styles chalata hai aur result print karta hai.
