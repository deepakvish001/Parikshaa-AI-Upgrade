Dark photos ko bright karne wale program mein **bugs dhoondho**.

`photo` `uint8` array `(H, W, C)` hai. **`fix_night_photo(photo, bright, contrast, gamma)` ko** har number $x$ par, order mein, ye karna chahiye:

1. **Brightness:** $a = x + \text{bright}$ (`bright` 0 ya zyada whole number).
2. **Contrast**, grey 128 ke aas paas: $b = 128 + \text{contrast} \cdot (a - 128)$.
3. **Clip:** $b < 0$ ho to $c = 0$, $b > 255$ ho to $c = 255$, warna $c = b$.
4. **Gamma:**

$$y = 255 \cdot \left(\frac{c}{255}\right)^{\text{gamma}}$$

Poori photo ke $y$ same shape ke **float** array mein return karo. Round mat karo, aur `photo` ko mat badalna.

**Log kya dekhte hain.**

- sabse tez lights apne peeche ki deewar se bhi gehri aati hain;
- tez contrast par kuch sabse dark kone `nan` aate hain, aur gamma 2 par wo lagbhag safed;
- kisi ne sirf lights theek ki to lamp, safed shirt aur safed deewar sab same number ban gaye, kam contrast par bhi.

**Dhoondho kya galat hai aur `fix_night_photo` theek karo.**
