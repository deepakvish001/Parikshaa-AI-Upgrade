Neeche diye method ko uske text se dobara banao. Weight table lambi hai: usme hazaaron rows aur sirf kuch columns ho sakte hain.

### Setup

Ek linear model $m$ features wali $N$ rows, yaani matrix $A$, ko $n$ outputs mein badalta hai. Chahiye wale outputs $Y$ hain ($N$ rows, $n$ columns) aur weights $W$ hain ($m$ rows, $n$ columns). Loss hai

$$f(W) = \frac{1}{2N} \cdot \|A W - Y\|^2$$

jahan $\|X\|$ matlab $X$ ki saari entries ke squares ke sum ka root. Har step mein saari $N$ rows lagti hain, aur $W_0 = 0$.

### Method

Diagonal optimiser har weight ko apna step size deta hai aur bhool jaata hai ki weights ki rows aur columns saajhi hain. Hum iski jagah do poori matrices rakhte hain: $L$ ($m$ by $m$) yaad rakhti hai ki gradient ki rows saath mein kaise hilin, $R$ ($n$ by $n$) yahi columns ke liye karti hai. Shuru mein $L_0 = \epsilon I$ aur $R_0 = \epsilon I$, jahan $I$ identity matrix hai; $\epsilon$ sirf isi ek baar judta hai. Steps $t = 1, \dots, T$ ke liye:

$$G_t = \frac{1}{N} \cdot A^\top (A W_{t-1} - Y)$$

$$L_t = L_{t-1} + G_t G_t^\top$$

$$R_t = R_{t-1} + G_t^\top G_t$$

$$D_t = L_t^{-1/4} G_t R_t^{-1/4}$$

$$W_t = W_{t-1} - \eta \cdot D_t$$

Dono yaadein istemaal hone se pehle abhi ka gradient le leti hain, aur unme kuch ghatta nahi. $\eta$ learning rate hai. Positive eigenvalues wali symmetric matrix $M$ ke liye $M^{-1/4}$ wahi eigenvectors wali symmetric matrix hai, jisme har eigenvalue $q$ badal kar $q^{-1/4}$ ho jaati hai. Ye entry by entry nahi liya jaata.

### What is reported

Har step ke liye: step se **pehle** ka loss, $f(W_{t-1})$, aur direction ka size, $\|D_t\|$. Aakhri step ke baad: $f(W_T)$, aur $W_T$ ki pehli aur aakhri row.

### Your task

**Teen functions likho**, har ek agle mein kaam aata hai:

- `inverse_fourth_root(M)` $M^{-1/4}$ return karta hai.
- `direction(grads, eps)` ko list $G_1, \dots, G_t$ milti hai aur wo $D_t$ return karta hai.
- `train(A, Y, eta, eps, T)` `(loss, size)` pairs ki list, aakhri loss aur $W_T$ return karta hai.

$L$ banane se pehle limits dekh lo. Aas paas ka program cases padhta hai aur report print karta hai.
