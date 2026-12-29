Har sachchi gaadi ko sabse kam kul cost par theek **ek** guess se jodo, aur loss nikaalo.

`logits` `(N, K + 1)`: $K$ classes ke scores aur **aakhri** mein "nothing". `boxes` `(N, 4)` aur `truths` `(M, 4)`, rows `cx, cy, w, h`. `labels` `(M,)`, 0 se $K - 1$.

Row $i$ ka softmax $p_i$ ho, to guess $i$ ko gaadi $k$ se jodne ki cost

$$\text{cost}_{ik} = -a \cdot p_i[\text{label}_k] + b \cdot \text{L1}_{ik} + g \cdot (1 - \text{GIoU}_{ik})$$

- $a$, $b$, $g$ `w_class`, `w_box`, `w_giou` hain.
- $\text{L1}$ chaar absolute differences ka sum hai.
- $\text{GIoU} = \text{IoU} - \frac{E - U}{E}$, $U$ union area, $E$ dono ke aas paas ka sabse chhota seedha box ka area.

**Pairing.** Theek $\min(N, M)$ pairs, koi guess ya gaadi do baar nahi, **cost ka sum sabse kam**. Bachi gaadiyan use nahi hoti.

**Loss.** Jude guess ka target uski gaadi ka label hai, baaki ka "nothing". $P = \max(1, \text{number of pairs})$ ke saath:

$$\text{loss} = a \cdot \frac{\sum_i v_i \cdot (-\log p_i[\text{target}_i])}{\sum_i v_i} + \frac{b}{P} \sum_{\text{pairs}} \text{L1} + \frac{g}{P} \sum_{\text{pairs}} (1 - \text{GIoU})$$

$v_i$ jude guess ke liye 1, baaki ke liye `w_empty`; natural log.

**`match_and_loss(logits, boxes, labels, truths, w_class, w_box, w_giou, w_empty)` likho** jo cost ka sabse chhota sum (koi gaadi na ho to 0) aur loss return kare. Sirf NumPy hai, to pairing khud likho. Logits 1000 tak jaate hain aur loss exact rehna chahiye. Har test mein saari sasti pairings same loss deti hain. Inputs ko mat badalna.
