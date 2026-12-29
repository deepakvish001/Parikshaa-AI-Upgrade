Sirf layer sizes aur weight variances se andaaza lagao ki har layer mein signal aur gradient kitne bade hain.

Layer $l$ (1 se `L`) $n_{l-1}$ numbers leti hai aur $n_l$ deti hai:

$$z_l = W_l h_{l-1}, \quad h_l = \phi_l(z_l)$$

$h_0$ input hai, mean square 1. Layer $l$ ke weights alag alag chune jaate hain, 0 ke aas paas barabar, variance $v_l$. $\phi_l$ `R` (ReLU) hai ya `N` (kuch nahi, $z_l$ waisa hi). ReLU aadha mean square rakhta hai, to `R` ke liye $c_l = \frac{1}{2}$ aur `N` ke liye $c_l = 1$.

**Forward.** $z_l$ ka mean square $q_l$, $c_0 = 1$ aur $q_0 = 1$ ke saath:

$$q_l = n_{l-1} \cdot v_l \cdot c_{l-1} \cdot q_{l-1}$$

**Backward.** $p_l$, $z_l$ ke hisaab se gradient ka mean square hai, $p_L = 1$ ke saath:

$$p_l = c_l \cdot n_{l+1} \cdot v_{l+1} \cdot p_{l+1}$$

**Loudness** forward mein $\log_{10}\sqrt{q_l}$ aur backward mein $\log_{10}\sqrt{p_l}$ hai. -3 loudness matlab numbers lagbhag hazaarve hisse ke.

**`whisper(widths, var, kinds)` likho.** `widths` mein $n_0$ se $n_L$, `var` mein $v_1$ se $v_L$, `kinds` `L` letters `R` aur `N` ki string hai. Return karo:

1. layer `L` ki forward loudness,
2. layers 1 se `L` ki sabse chhoti forward loudness,
3. layer 1 ki backward loudness,
4. layers 1 se `L` ki sabse badi backward loudness.

Layers 50000 ho sakti hain, aur mean squares kisi bhi float se bahut chhote ya bade ho sakte hain.
