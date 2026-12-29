Har score $z$ ko 0 aur 1 ke beech ke chance aur uske do logarithms mein badlo, bahut bade ya bahut chhote scores par toote bina.

$$p = \frac{1}{1 + e^{-z}}$$

$e$ lagbhag 2.71828 hai. Score 0 aadha chance deta hai. Saath mein $\log(p)$ (beej ugta hai) aur $\log(1 - p)$ (nahi ugta) bhi chahiye, dono natural logarithms (base $e$).

**`seed_chances(z)` likho.** `z` `n` scores ka 1-D float array hai. `n` lambai ke **teen arrays return karo**: chances $p$, values $\log(p)$ aur values $\log(1 - p)$. Jawab bahut bade aur bahut chhote scores par bhi sahi hone chahiye: har ek finite number ho. `z` mat badalna.
