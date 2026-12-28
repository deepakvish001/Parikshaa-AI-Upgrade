Ek photo shop raat ki shaadi ki andheri photos theek karti hai. Ek helper ne program likha, aur wo tumhare editor mein hai. Wo ant tak chalta hai, par photos galat aati hain:

- sabse chamakdar lights apne peeche ki deewar se bhi gehri aati hain;
- zyada contrast par kuch sabse andhere kone `nan` (not a number) print hote hain, aur gamma 2 par wo lagbhag safed aate hain;
- shop ke maalik ne sirf lights theek ki, par phir lamp, safed shirt aur safed deewar sab ek hi number ban gaye, kam contrast par bhi.

**Pata karo ki kya galat hai aur `fix_night_photo(photo, bright, contrast, gamma)` ko theek karo.** `photo` ek `uint8` array hai, shape `(H, W, C)`: rows, columns, channels, 0 se 255 tak ke whole numbers. Function ko photo ke har number $x$ ke saath ye karna hai, isi order mein:

1. **Brightness:** `bright` jodo, jo 0 ya usse bada whole number hai: $a = x + \text{bright}$.
2. **Contrast**, beech ke grey 128 ke aas paas: $b = 128 + \text{contrast} \cdot (a - 128)$. 1 se zyada contrast values ko 128 se door le jaata hai, 1 se kam unhe paas laata hai.
3. **Allowed range mein kaatna, sirf ek baar aur sirf yahan:** $c = 0$ agar $b < 0$, $c = 255$ agar $b > 255$, aur warna $c = b$.
4. **Gamma:** ek mod jo 0 aur 255 ko apni jagah rakhta hai:

$$y = 255 \cdot \left(\frac{c}{255}\right)^{\text{gamma}}$$

Poori photo ke liye $y$ return karo, usi shape ke **float** array mein. Round mat karo, aur `photo` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
