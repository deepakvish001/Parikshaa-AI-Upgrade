Diffusion network noise, saaf photo ya velocity predict kar sakta hai. `x` aur teeno mein se ek diya ho to teeno nikaalo.

**`all_three(kind, given, x, share)` likho.** `given` aur `x` float arrays `(N, D)` hain, `share` `(N,)` photo ka bacha share $\bar\alpha$ hai, `kind` `(N,)` batata hai ki `given` ki har row kya hai: `0` noise, `1` saaf photo, `2` velocity.

Saaf photo $c$, noise $e$, $a = \sqrt{\bar\alpha}$ aur $b = \sqrt{1 - \bar\alpha}$ ke saath:

$$x = a \cdot c + b \cdot e$$

$$v = a \cdot e - b \cdot c$$

Share 0, par `x` sirf noise hai; share 1, par `x` saaf photo hi hai. Wahan kuch jaankari kho jaati hai, isliye ye rules maano:

- noise diya ho aur `share < 0.000001`: saaf photo ko sab `0` lo;
- saaf photo di ho aur `1 - share < 0.000001`: noise ko sab `0` lo;
- dono cases mein velocity inhi values se uske formula se nikaalo.

**Teen arrays `(N, D)` return karo: noise, clean, velocity.** Diya gaya kind jaisa tha waisa lautta hai. Inputs ko mat badalna, aur `nan` ya `inf` kabhi return mat karna.
