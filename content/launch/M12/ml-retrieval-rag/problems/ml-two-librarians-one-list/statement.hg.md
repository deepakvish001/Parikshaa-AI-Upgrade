Do librarian ek sawaal ka jawab dene wale notes dhoondhte hain. **Word** librarian milte hue words ginti hai: uske scores 0 se kuch sau tak jaate hain. **Sense** librarian matlab dekhta hai: uske scores -1 aur 1 ke beech hain. Ye scores jode nahi ja sakte, isliye sirf dono lists ki **jagah** kaam aati hai.

- Word list mein sirf wo notes hain jinka word score **0 se upar** hai. Sense list mein koi bhi note ho sakta hai.
- Har list score se lagti hai, sabse bada pehle; score barabar ho to chhote number wala note pehle. Phir har list pehle `depth` notes ke baad kaat di jaati hai.
- Jagah 1 se shuru hoti hai. List mein jagah $p$ wale note ko us list se $\dfrac{w}{c + p}$ milta hai, jahan $w$ us list ka weight hai. Jis list mein note nahi hai, wo use kuch nahi deti.

$$\text{joined} = \frac{w_{\text{word}}}{c + p_{\text{word}}} + \frac{w_{\text{sense}}}{c + p_{\text{sense}}}$$

Judi hui list mein har wo note hai jo do kati hui lists mein se **kam se kam ek** mein hai, chahe weight 0 hone se uska joined score 0 ho. **Joined scores ko 12 decimals tak round karo**, phir unhe lagao, sabse bada pehle; barabar ho to chhota note number pehle. Pehle `k` notes rakho, ya kam hon to saare.

**`one_list(word, sense, depth, c, weights, k)` likho.** `word` aur `sense` `n` lambai ke 1-D float arrays hain; note `i` ke scores `word[i]` aur `sense[i]` hain, ginti 0 se. `weights` do weights ka joda hai, word wala pehle. Do arrays return karo: note numbers aur unke joined scores. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
