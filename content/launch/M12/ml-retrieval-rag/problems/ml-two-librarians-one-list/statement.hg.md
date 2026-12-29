Word search ki list aur meaning search ki list ko ek ranking mein jodo, dono lists ki sirf **jagah** use karke (weighted reciprocal rank fusion).

**`one_list(word, sense, depth, c, weights, k)` likho.** `word` aur `sense` length `n` ke 1-D float arrays hain; note `i` (0 se) ke scores `word[i]` aur `sense[i]` hain. Word scores 0 se kuch sau tak jaate hain, sense scores -1 aur 1 ke beech hote hain. `weights` do weights ka pair hai, word wala pehle.

- Word list mein sirf wahi notes hain jinka word score **0 se upar** hai. Sense list mein koi bhi note ho sakta hai.
- Har list ko score se sort karo, bada pehle; barabar score: chhota note number pehle. Phir har list ke sirf pehle `depth` notes rakho.
- Jagah 1 se shuru hoti hai. List mein jagah $p$ wale note ko us list se $\dfrac{w}{c + p}$ milta hai, jahan $w$ us list ka weight hai. Jis list mein note nahi, wo kuch nahi deti.

$$\text{joined} = \frac{w_{\text{word}}}{c + p_{\text{word}}} + \frac{w_{\text{sense}}}{c + p_{\text{sense}}}$$

Joined list mein har wo note hai jo dono kati lists mein se **kam se kam ek** mein ho, chahe weight 0 ki wajah se uska joined score 0 ho. **Joined scores ko 12 decimals tak round karo**, phir sort karo, bada pehle; barabar score: chhota note number pehle. Pehle `k` rakho, kam hon to saare.

**Do arrays return karo**: note numbers aur unke joined scores. Inputs ko mat badalna.
