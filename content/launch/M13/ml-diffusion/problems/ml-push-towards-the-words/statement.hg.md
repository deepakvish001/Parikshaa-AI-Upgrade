Ek studio ka model shabdon ki ek line se block print banata hai. Har step par wo picture mein mile noise ka andaza lagata hai. Wo shabdon ko behtar sune, isliye studio usse ek se zyada baar poochta hai: chahe gaye shabdon ke saath (`words`), bina kisi shabd ke (`empty`), aur un shabdon ke saath jo print mein **nahi** dikhne chahiye (`avoid`). Teeno jawabon ka shape `(N, C, P)` hai: `N` print, `C` colour channel, har channel mein `P` pixel.

Har print ka apna `mode` hai, jo batata hai ki kis jawab se shuru karna hai:

- `0`: customer ne koi shabd nahi diya. Result `empty` ki row hai, jaisi hai waisi hi, aur neeche ka kuch lagu nahi hota.
- `1`: `empty` se shuru karo.
- `2`: `avoid` se shuru karo.

Mode 1 aur 2 mein, $s$ shuruaati jawab hai, $c$ `words` ki row aur $w$ is print ki apni `strength`:

$$g = s + w \cdot (c - s)$$

Tez dhakke se numbers bahut bade aur colours bhadkeele ho jaate hain. Isliye $g$ ka failaav wapas $c$ ke failaav tak laao, par sirf kuch had tak, $\phi$ share se (`mix`, sab print ke liye ek hi number):

$$\text{result} = \phi \cdot g \cdot \frac{\text{std}(c)}{\text{std}(g)} + (1 - \phi) \cdot g$$

$\text{std}$ ek print ke **saare** `C * P` numbers ka standard deviation hai, ginti se divide karke (`ddof = 0`). Agar $\text{std}(g) < 0.00000001$ ho, to result $g$ hai.

**`push_to_words(words, empty, avoid, mode, strength, mix)` likho.** `mode` (integers) aur `strength` (floats) ka shape `(N,)` hai. `(N, C, P)` shape ka float array return karo. Inputs ko mat badalna.
