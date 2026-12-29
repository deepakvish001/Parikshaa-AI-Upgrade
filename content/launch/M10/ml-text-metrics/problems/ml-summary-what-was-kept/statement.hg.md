Naapo ki ek insaan ki likhi chhoti line (**reference**) ka kitna hissa usi bulletin ke tool wale **summary** ne rakha, do tareekon se.

- **Runs.** Run `n` saath saath wale shabd hain. $a$ reference me runs ki ginti hai aur $b$ summary me, repeats samet. Jo run ek text me $x$ baar aur doosre me $y$ baar hai, wo $\min(x, y)$ common runs deta hai; $c$ alag runs par inka sum hai.
- **Order.** Ab $a$ aur $b$ shabdon ki ginti hain, aur $c$ us sabse lambi shabd list ki length hai jo **dono** texts me baayein se daayein padhi ja sake, beech ke shabd chhod sakte ho.

Har tareeka recall $R$, precision $P$ aur unka joint score $F$ deta hai. Diya gaya $\beta$ batata hai ki recall kitna zyada matter karta hai:

$$R = \frac{c}{a}, \quad P = \frac{c}{b}, \quad F = \frac{(1 + \beta^2) \cdot P \cdot R}{\beta^2 \cdot P + R}$$

$c = 0$ ho to teeno 0 hain, tab bhi jab $a$ ya $b$ 0 ho.

**`summary_scores(refs, summaries, n, beta)` likho.** Dono `s` texts ki lists hain, aur text shabdon ki list hai; summary khaali ho sakta hai. Har pair ke liye chhe numbers alag nikaalo, phir **har number ka pairs par mean** is order me return karo: runs ke $R, P, F$, phir order ke $R, P, F$. Yaani lautaya $F$, $F$ values ka mean hai.
