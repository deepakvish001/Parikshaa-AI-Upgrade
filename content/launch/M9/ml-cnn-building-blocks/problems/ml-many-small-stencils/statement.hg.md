3 × 3 convolutions ka stack ReLU aur pool ke saath chalao, aur uski keemat ek bade kernel se compare karo.

Photo $(C, H, W)$ hai. Layer $i$ mein $(O, I, 3, 3)$ shape ke kernels $K$ aur har output channel ka ek bias $b_o$ hai. Stride 1, **zeros ka ek border**, to size wahi, aur **har** layer ReLU par khatam:

$$Y[o, r, c] = \max\left(0,\; b_o + \sum_{m=0}^{I-1} \sum_{i=0}^{2} \sum_{j=0}^{2} K[o, m, i, j] \cdot X[m, r + i - 1, c + j - 1]\right)$$

Bahar 0 hai; kernel palta nahi jaata. Aakhri layer ke baad pool har $2 \times 2$ block ka sabse bada rakhta hai (stride 2); bina jodi ki aakhri row ya column hata di jaati hai.

Ye bhi nikaalo:

- **view**: aakhri ReLU ke baad aur pool se pehle ek jagah jitne input square par depend karti hai uska side;
- **small**: $n$ layers ke saare kernel weights, bina biases;
- **big**: same view wali ek layer ke weights, photo ke $C$ channels se seedha aakhri layer ke channels tak, bina biases.

**`small_stack(photo, kernels, biases)` likho.** `photo` float array $(C, H, W)$, `kernels` $n$ arrays $(O, I, 3, 3)$ ki list, `biases` length $O$ ke $n$ arrays ki list. `(out, view, small, big)` return karo, `out` pooled array. Inputs ko mat badalna. Bade tests mein pixels par Python loop bahut slow hai.
