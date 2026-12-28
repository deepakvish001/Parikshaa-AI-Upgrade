Kapde chhaapne wala har design ko $C$ paint tables ke dher ki tarah rakhta hai, har paint ke liye ek. Ek mixer unse $O$ naye paint banata hai. Wo har pixel par alag kaam karta hai: kisi pixel par naya paint $o$, **usi pixel** ke $C$ purane paints ka weighted sum hai, plus ek bias. Ye 1 by 1 size ke kernels wala convolution hai.

Designs ka shape $(N, C, H, W)$ hai: design, paint, row, column. Weights ka shape $(O, C, 1, 1)$ hai aur bias ki lambai $O$ hai:

$$Y[n, o, r, c] = b_o + \sum_{m=0}^{C-1} K[o, m, 0, 0] \cdot X[n, m, r, c]$$

Kisi ne iska tez version likha: saare pixels ko ek lambi table mein rakho, ek matrix product karo, aur result ko wapas shape do. **Starter ka program kharab hai.** Kaam karne wale ye batate hain:

- ek purane paint aur ek naye paint wala design sahi aata hai;
- sirf ek pixel ka design sahi aata hai, paints chahe kitne bhi hon;
- kai paints wale bade designs ka shape sahi hota hai aur koi error message nahi aata, par tasveer phati hui hoti hai: alag alag jagahon ke numbers mil jaate hain.

**`mix_channels(designs, weights, bias)` ko theek karo.** `designs` aur `weights` 4-D float arrays hain, `bias` 1-D float array hai. $(N, O, H, W)$ shape ka output return karo. Inputs ko mat badalna. Function mein jitna chaho badal sakte ho; saare pixels ke liye ek matrix product wala idea sahi hai aur rakhne layak hai.

Function ke aas paas ka program sahi hai. Wo cases padhta hai aur result print karta hai.
