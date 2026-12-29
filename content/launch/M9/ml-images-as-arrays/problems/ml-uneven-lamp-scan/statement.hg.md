Har pixel ko uske aas paas ke mean se compare karke ink pixels mark karo.

`img` `uint8` array `(H, W)` hai. Pixel ki window mein wo saare pixels hain jo zyada se zyada `r` rows **aur** `r` columns door hain; border par wo **kat** jaati hai (sirf maujood pixels gine jaate hain).

$$\text{mean}_{i,j} = \frac{1}{|N_{i,j}|} \sum_{(a,b) \in N_{i,j}} \text{img}_{a,b}$$

$N_{i,j}$ pixel $(i, j)$ ki window hai, $|N_{i,j}|$ uska size. Pixel **ink** hai jab wo mean minus `c` se **strictly kam** ho:

$$\text{ink}_{i,j} ⇔ \text{img}_{i,j} < \text{mean}_{i,j} - c$$

**`ledger_ink(img, r, c)` likho.** `(mean, ink)` return karo: float aur boolean array, dono `(H, W)`. `r` 0 ho sakta hai, photo se bada, ya badi photos par sainkdon mein. `img` ko mat badalna.
