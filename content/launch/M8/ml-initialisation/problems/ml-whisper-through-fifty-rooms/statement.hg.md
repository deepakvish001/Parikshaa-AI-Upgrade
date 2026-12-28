Ek phusphusahat ek kamre se doosre kamre mein jaati hai. Har kamra use thoda sa dheema kar de to ant mein koi nahi sunta. Deep network mein signal bhi aisa hi karta hai, aur wapas aate waqt gradient bhi. Kya hoga, ye layers ke size aur weights ke spread se pehle hi pata chal sakta hai, ek bhi weight nikaale bina.

Layer $l$ (1 se `L` tak) $n_{l-1}$ numbers leti hai aur $n_l$ numbers deti hai:

$$z_l = W_l h_{l-1}, \quad h_l = \phi_l(z_l)$$

$h_0$ input hai, aur uske squares ka mean 1 hai. Layer $l$ ke weights alag se nikaale jaate hain, 0 ke dono taraf barabar, variance $v_l$ ke saath. Function $\phi_l$ ya to `R` hai, yaani ReLU, ya `N`, yaani kuch nahi ($z_l$ jaisa hai waisa hi rehta hai). $z_l$ ke aadhe numbers zero se neeche hain, isliye ReLU ke baad mean square aadha bachta hai: `R` ke liye $c_l = \frac{1}{2}$ aur `N` ke liye $c_l = 1$ lo.

**Aage ki taraf.** $z_l$ ke numbers ka mean square $q_l$ ye hai, jahan $c_0 = 1$ aur $q_0 = 1$:

$$q_l = n_{l-1} \cdot v_l \cdot c_{l-1} \cdot q_{l-1}$$

**Peeche ki taraf.** $p_l$ us gradient ka mean square hai jo $z_l$ ke liye hai. Ye aakhri layer par $p_L = 1$ se shuru hota hai aur peeche jaata hai:

$$p_l = c_l \cdot n_{l+1} \cdot v_{l+1} \cdot p_{l+1}$$

Kisi layer ki **loudness** mean square ke root ka $\log_{10}$ hai: aage ke liye $\log_{10}\sqrt{q_l}$ aur peeche ke liye $\log_{10}\sqrt{p_l}$. Loudness -3 ka matlab hai ki numbers lagbhag hazaarve hisse jitne hain.

**`whisper(widths, var, kinds)` likho.** `widths` mein $n_0$ se $n_L$ hain, `var` mein $v_1$ se $v_L$, aur `kinds` `L` letters ka string hai, `R` aur `N`. Chaar numbers return karo:

1. layer `L` ki aage wali loudness,
2. layers 1 se `L` mein sabse chhoti aage wali loudness,
3. layer 1 ki peeche wali loudness,
4. layers 1 se `L` mein sabse badi peeche wali loudness.

Layers 50000 tak ho sakti hain, aur mean squares khud kisi bhi float se bahut chhote ya bahut bade ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
