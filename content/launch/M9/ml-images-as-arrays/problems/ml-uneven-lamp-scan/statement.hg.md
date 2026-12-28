Dukaan ki purani bahi ki photo ek table lamp ke neeche li gayi hai. Lamp ke paas ink bhi chamakti hai, aur door kagaz bhi gehra hai, isliye koi ek grey dono ko alag nahi karta. Har pixel ko **apne aas paas** se milana hoga.

`img` ek `uint8` array hai jiska shape `(H, W)` hai. Pixel ki window mein wo saare pixels hain jo usse zyada se zyada `r` rows **aur** zyada se zyada `r` columns door hain. Border par window **kat jaati hai**: sirf wahi pixels usmein hain jo maujood hain, aur mean sirf unhi par liya jaata hai.

$$\text{mean}_{i,j} = \frac{1}{|N_{i,j}|} \sum_{(a,b) \in N_{i,j}} \text{img}_{a,b}$$

Yahan $N_{i,j}$ pixel $(i, j)$ ki window hai aur $|N_{i,j}|$ usmein pixels ki ginti. Pixel **ink** hai jab uska grey, mean minus `c` se **sakhti se kam** ho:

$$\text{ink}_{i,j} \iff \text{img}_{i,j} < \text{mean}_{i,j} - c$$

**`ledger_ink(img, r, c)` likho.** `(mean, ink)` return karo: ek float array aur ek boolean array, dono ka shape `(H, W)`. `r` 0 ho sakta hai aur poori photo se bada bhi. `img` ko mat badalna.

Photos badi hain aur `r` saikdon mein ho sakta hai. Function ke aas paas ka program har row ka saar print karta hai.
