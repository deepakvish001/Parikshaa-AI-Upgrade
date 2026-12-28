Kheton ki satellite photos bahut hain, labels kam. Isliye model khud ko sikhata hai: photo ki zyadatar tiles chhupa di jaati hain, aur use jo thodi dikhti hain unse baaki ka andaaza lagana hota hai. Tum model ke aas paas ka hissa likhte ho: kaun chhupega, tokens ki row wapas kram mein kaise aayegi, aur loss.

Ek photo mein `N` tiles hain, har ek `P` pixel numbers ki row. Ye karo:

**1. Chuno.** Har tile ka ek diya hua `noise` number hai. **Sabse kam** noise wali `keep` tiles dikhti rehti hain, baaki sab chhup jaati hain. Noise barabar ho to chhote index wali tile pehle aati hai.

**2. Wapas rakho.** Encoder dikhne wali tiles pehle hi padh chuka hai. Uske result `enc` mein `d` numbers ki `keep` rows hain, **badhte noise ke kram mein**, photo ke kram mein nahi. Photo ke kram mein `N` rows ki poori table $F$ banao: dikhne wali tile ko `enc` ki apni row milti hai, aur har chhupi tile ko wahi ek row `hole`.

**3. Andaaza lagao.** Ek chhota decoder list mein padosiyon ko dekhta hai. Row $h_i$ rows $F_{i-1}$, $F_i$, $F_{i+1}$ ka seedha mean hai; dono siron par jo row hai hi nahi, wo mean se bahar rehti hai. Andaaza $\hat{y}_i = h_i W$ hai, jahan `W`, jo `dec` naam se diya hai, shape `(d, P)` ka hai.

**4. Target.** Model ko tile ka pattern batana hai, uski chamak nahi. Isliye har tile $x_i$ ko uske apne mean $\mu_i$ aur variance $\sigma_i^2$ se normalise karte hain. Variance mein `P - 1` se bhaag dete hain:

$$y_i = \frac{x_i - \mu_i}{\sqrt{\sigma_i^2 + 10^{-6}}}$$

**5. Loss.** Tile ke `P` pixels par $(\hat{y}_i - y_i)^2$ ka mean lo, aur phir sirf **chhupi** tiles par mean. Koi tile chhupi na ho to loss 0 hai.

**`hidden_loss(tiles, noise, keep, enc, hole, dec)` likho.** Shapes hain `(N, P)`, `(N,)`, ek whole number, `(keep, d)`, `(d,)` aur `(d, P)`. Do cheezein return karo: photo ke kram mein `N` numbers ka array, chhupi ke liye 1 aur dikhne wali ke liye 0, aur loss. Inputs ko mat badalna.
