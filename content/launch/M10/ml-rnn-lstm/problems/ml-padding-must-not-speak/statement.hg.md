Ek karaoke machine kai gaane ki lines ek saath padhti hai. Chhoti lines ko blanks se bhara jaata hai, aur blanks mein bache-khuche numbers pade hote hain. Ek **mask** batata hai ki kaunsi jagah asli word hai (1) aur kaunsi blank (0). Blank kahin bhi ho sakta hai: shuru mein, beech mein ya ant mein.

Har line zeros ki state se shuru hoti hai. Asli jagah par state $h$ ($H$ numbers ki row) word $x$ se nayi banti hai:

$$h_{new} = \tanh(x W + h U + b)$$

Blank par state **bilkul waisi hi rehti hai**.

**`hush_padding(X, mask, W, U, b)` likho.** `X` ka shape `(N, T, D)` hai, `mask` integer array `(N, T)` hai, `W` `(D, H)`, `U` `(H, H)`, aur `b` `(H,)`. `(N, H)` shape ke do arrays return karo:

- `last`: har line ki aakhri jagah ke baad ki state;
- `mean`: line ki sirf **asli** jagahon ki states ka average.

Jis line mein koi asli jagah nahi, use dono mein zeros milte hain. Inputs ko mat badalna. Jagahon par loop theek hai, par plain Python mein ek ek number par kaam karna bahut dheema hai.
