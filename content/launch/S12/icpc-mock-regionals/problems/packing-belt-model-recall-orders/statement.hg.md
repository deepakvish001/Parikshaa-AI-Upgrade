Packing belt par parts line me khade hain. Shuru me belt khali hai. System ko `q` orders ek ke baad ek milte hain:

- `1 t`: model `t` ka naya part **peeche** rakha jata hai. Parts ko belt par rakhne ke kram me `1, 2, 3, ...` number milta hai.
- `2 0`: packer **aage** wala part uthata hai.
- `3 0`: inspector **peeche** wala part uthata hai.
- `4 t`: model `t` recall hota hai. **Model `t` ke wo saare parts jo abhi belt par hain** hata diye jate hain. Baad me rakhe gaye model `t` ke parts theek hain.

**Kind 2 ya 3 ke har order ke liye uthaye gaye part ka number do, ya belt khali ho to `-1`. Inke baad batao ki belt par kitne parts bache hain.**

Function `serveBelt(q, kind, model)` likho (Python aur C me: `serve_belt`) jo ye list lautaye.
