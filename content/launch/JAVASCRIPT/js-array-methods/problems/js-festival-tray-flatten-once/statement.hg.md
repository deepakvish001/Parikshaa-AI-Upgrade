Festival se pehle post office ki ek tray mein items line se rakhe hain. Item ya to ek letter hai, apne code (string) se, ya ek bandha hua bundle (codes ki array). Clerk nayi tray banata hai:

- Jis letter ka code `X` se shuru hota hai wo phata hua hai: use chhod do.
- Jis letter ka code `R` se shuru hota hai wo registered hai: wo jaata hai, aur **theek uske baad** ek slip, `ACK-` ke saath wahi code.
- Baaki har letter jaisa hai waisa jaata hai.
- Bundle **bandha hi rehta hai**, ek item ki tarah. Usmein se phate letters nikal diye jaate hain; andar ke `R` letters ko slip nahi milti. Jis bundle mein kuch na bache wo chhod diya jaata hai.

**Function `sortTray(tray)` likho.** Ye nayi tray array ki tarah return karta hai. Purane bundles mat badlo.

`tray` **array nahi hai**. Ye ek sealed object hai jiska ek hi method hai, `tray.flatMap(fn)`, jo array wale method jaisa chalta hai.

Function ke aas paas ka program likha hua hai. Wo nayi tray print karta hai aur phir purane bundles mein bache codes ginta hai.
