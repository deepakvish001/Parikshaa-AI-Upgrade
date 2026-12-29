Ek matrix product ki tarah likhe 1 by 1 convolution mein **bug dhoondho**.

Images ka shape $(N, C, H, W)$, weights $(O, C, 1, 1)$, bias length $O$:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} K[o, m, 0, 0] \cdot X[n, m, r, c]$$

Starter saare pixels ko ek lambi table mein rakhta hai, ek matrix product karta hai aur result ko wapas shape deta hai. **Wo toota hai:**

- ek input channel aur ek output channel par sahi;
- ek pixel wali image par kitne bhi channels ho, sahi;
- badi images aur kai channels par shape sahi aur koi error nahi, lekin alag jagahon ke numbers mil jaate hain.

**`mix_channels(designs, weights, bias)` theek karo.** `designs` aur `weights` 4-D float arrays hain, `bias` 1-D. $(N, O, H, W)$ return karo. Inputs ko mat badalna. Function jitna chaaho badlo; saare pixels ke liye ek matrix product ka idea sahi hai.
