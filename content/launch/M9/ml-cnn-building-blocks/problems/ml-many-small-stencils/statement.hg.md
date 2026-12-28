Ek handloom dukaan saree ke border mein bunai ki galtiyan dekhti hai. Ek bada stencil poora motif ek saath dekh leta. Engineer uski jagah kai chhote $3 \times 3$ stencil ek ke baad ek lagata hai, aur dono tareekon ka result aur kharch dekhna chahta hai.

Photo ka shape $(C, H, W)$ hai: channels, rows, columns. Block mein $n$ convolution layers hain. Layer $i$ ke kernels $K$ ka shape $(O, I, 3, 3)$ hai, jahan $I$ andar aane wale channels hain aur $O$ bahar jaane wale, aur har output channel ka ek bias $b_o$ hai. Wo stride 1 se apne input $X$ par slide karti hai, chaaron taraf **zeros ka ek border** lagakar, isliye rows aur columns utne hi rehte hain, aur **har** layer ke ant mein ReLU hai:

$$Y[o, r, c] = \max\left(0,\; b_o + \sum_{m=0}^{I-1} \sum_{i=0}^{2} \sum_{j=0}^{2} K[o, m, i, j] \cdot X[m, r + i - 1, c + j - 1]\right)$$

Photo ke bahar ki jagahein 0 hain. Kernel ko ghumaya nahi jaata. Aakhri layer ke baad ek pool har $2 \times 2$ block ki sabse badi value rakhta hai (stride 2). Jis aakhri row ya column ka jodidaar nahi, wo chhod di jaati hai.

Kharch ke liye teen poore numbers nikalo:

- **view**: input pixels ke us square ki side jis par ek jagah depend kar sakti hai, aakhri ReLU ke baad aur pool se pehle;
- **small**: $n$ layers ke saare kernel weights milakar, bina biases;
- **big**: utne hi view wali ek akeli layer ke weights, photo ke $C$ channels se seedhe aakhri layer ke channels tak, bina biases.

**`small_stack(photo, kernels, biases)` likho.** `photo` float array $(C, H, W)$ hai, `kernels` $n$ float arrays $(O, I, 3, 3)$ ki list, `biases` $O$ lambai ke $n$ float arrays ki list. `(out, view, small, big)` return karo, jahan `out` pool kiya hua array hai. Inputs ko mat badalna. Bade tests saare pixels par seedhe Python loop ke liye bahut dheeme hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
