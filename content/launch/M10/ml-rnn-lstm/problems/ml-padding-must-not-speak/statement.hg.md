Padded song lines par simple RNN aise chalao ki khaali jagahen state ko kabhi na badlein. **Mask** batata hai kaunsi jagah asli shabd hai (1) aur kaunsi khaali (0). Khaali jagah kahin bhi ho sakti hai: shuru me, beech me ya ant me. Khaali jagahon me bache hue numbers hain.

Har line zeros wale state se shuru hoti hai. Asli jagah par state $h$ ($H$ numbers ki row) shabd $x$ se naya hota hai:

$$h_{new} = \tanh(x W + h U + b)$$

Khaali jagah par state **bilkul waisa hi rehta hai**.

**`hush_padding(X, mask, W, U, b)` likho.** `X` ki shape `(N, T, D)` hai, `mask` `(N, T)` integer array, `W` `(D, H)`, `U` `(H, H)`, `b` `(H,)`. **`(N, H)` shape ke do arrays return karo:**

- `last`: har line ki aakhri jagah ke baad ka state;
- `mean`: line ki sirf **asli** jagahon ke states ka average.

Jis line me koi asli jagah nahi, use dono me zeros milte hain. Inputs ko mat badalna. Jagahon par loop theek hai, par plain Python me ek ek number par kaam karna bahut slow hai.
