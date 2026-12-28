Diffusion model kharab tasveer theek karna seekhta hai. Uske abhyas ke liye hum ek saaf tasveer ko dheere dheere kharab karte hain, `T` dinon mein har din thoda, jaise saaf paani mein syaahi ki boondein.

Day `t` par (din 1 se gine jaate hain) jo kuch hai uska $\beta_t$ hissa noise se badal jaata hai. Jo hissa bachta hai wo $\alpha_t = 1 - \beta_t$ hai. Day `t` ke baad pehli tasveer ka jo **share** abhi bacha hai, wo saare bache hisson ka product hai:

$$\bar\alpha_t = \alpha_1 \cdot \alpha_2 \cdot \ldots \cdot \alpha_t$$

Values $\beta_1, \ldots, \beta_T$ barabar steps mein `first` se `last` tak jaati hain, aur dono sire shaamil hain. Jab `T` 1 ho, to akeli value `first` hai.

**`picture_left(T, first, last, line)` likho.** Do cheezein return karo:

- shape `(T,)` ka 1-D float array, jisme day 1, day 2, ..., day `T` ke baad ka share ho;
- us pehle din ka number jiska share `line` se **kam** ho, ya `0` agar aisa koi din na ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
