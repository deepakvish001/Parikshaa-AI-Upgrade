Ek xerox dukaan sirf kaale aur grey mein print karti hai, par log colour photos bhi laate hain.

**Colour photo** `(H, W, 3)` shape ka array hai: `H` rows, `W` columns, aur har pixel ke 0 se 255 tak ke teen numbers, red, green, blue ke order mein. **Grey photo** `(H, W)` shape ka array hai: har pixel ka bas ek number, 0 kaala aur 255 safed.

Aankh ko green roshni utni hi blue roshni se kaafi zyada chamakdar lagti hai. Isliye dukaan har colour ko ek **weight** deti hai. Pixel ki grey value hai

$$g = w_r \cdot R + w_g \cdot G + w_b \cdot B$$

jahan $R, G, B$ pixel ke red, green aur blue numbers hain aur $w_r, w_g, w_b$ teen weights.

**`grey_copy(photo, weights)` likho.** `photo` ek `uint8` array hai (0 se 255 tak ke whole numbers). `weights` ek float array hai jisme teen weights red, green, blue ke order mein hain. `(H, W)` shape ka **float** array return karo:

- agar `photo` ki shape `(H, W, 3)` hai, to har pixel ki grey value, bina round kiye;
- agar `photo` ki shape `(H, W)` hai, to wo pehle se grey hai: wahi numbers, float mein. Weights ka use nahi hota.

`photo` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
