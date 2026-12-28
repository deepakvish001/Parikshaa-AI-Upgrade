Farida ki Bhopal wali mithai ki dukaan har dibba bhejne se pehle naapti hai: grams mein wazan, cheeni ka hissa, oven ka temperature, paani parts per million mein, waghera. Ek tester ne kuch dibbe khol kar har ek par 1 (achha) ya 0 (kharab) likha hai. Ab tester ka kaam ek **neuron** ko karna hai.

Neuron row ke numbers $x_j$ ko ek ek weight $w_j$ ke saath jodta hai, saath mein bias $b$, aur score kam se kam 0 ho to 1 kehta hai:

$$z = \sum_{j=1}^{d} x_j \cdot w_j + b$$

Har case mein dibbe bilkul isi form ke ek chhupe rule par chalte hain, par tester insaan hai: border ke paas uske marks hil jaate hain, aur kuch seedhe galat hain. Columns ke size bahut alag hain, kuch 0.3 ke aas paas aur kuch 12000 ke aas paas. Koi column har row mein ek hi number bhi rakh sakta hai.

**`check_boxes(X, y, X_new)` likho.** `X` shape `(n, d)` ka float array hai, har jaanche hue dibbe ki ek row, aur `y` mein uske `n` marks hain. `X_new` ka shape `(m, d)` hai: usi dukaan ke naye dibbe, unhi units mein naape hue, par unke average jaanche hue dibbon se alag ho sakte hain. `m` predictions return karo, har ek 0 ya 1. Training jaise chaho karo, sirf NumPy ke saath.

**Test tab pass hai jab uske saare naye dibbon mein se kam se kam 90 percent sahi hon**, test ke saare cases mila kar. Naye dibbe chhupe border ke bahut paas kabhi nahi hote.

Function ke aas paas ka program cases padhta hai aur predictions print karta hai.
