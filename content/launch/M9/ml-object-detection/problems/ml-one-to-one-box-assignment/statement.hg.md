Parking lot ka ek naya detector har photo ke liye tay ginti ke guesses deta hai aur baad mein koi safai nahi maangta. Ye tabhi chalta hai jab training mein har asli gaadi **ek hi** guess ke saath judi ho, aur baaki har guess "yahan kuch nahi" kehna seekhe.

$N$ guesses hain aur $M$ gaadiyan. `logits` ka shape `(N, K + 1)` hai: $K$ classes ke kachche scores aur **aakhri** column mein "kuch nahi" ka. `boxes` ka shape `(N, 4)` aur `truths` ka shape `(M, 4)` hai, dono ki rows `cx, cy, w, h` hain (beech, chaudai, unchai). `labels` ka shape `(M,)` hai, classes 0 se $K - 1$ tak.

$p_i$, `logits` ki row $i$ ka softmax hai. Guess $i$ ko gaadi $k$ se jodne ki cost hai

$$\text{cost}_{ik} = -a \cdot p_i[\text{label}_k] + b \cdot \text{L1}_{ik} + g \cdot (1 - \text{GIoU}_{ik})$$

- $a$, $b$ aur $g$ numbers `w_class`, `w_box` aur `w_giou` hain.
- $\text{L1}$, `cx, cy, w, h` ke chaar absolute differences ka sum hai.
- $\text{GIoU} = \text{IoU} - \frac{E - U}{E}$, jahan $U$ dono boxes ka milkar ghera hua area hai aur $E$ dono ke aas paas ke sabse chhote seedhe box ka area.

**Jodna.** Theek $\min(N, M)$ pairs banao. Koi guess ya gaadi do pairs mein nahi hai. Unhe aise chuno ki **costs ka sum sabse kam ho**. $M > N$ hone par jo gaadiyan bachti hain wo bilkul istemaal nahi hoti.

**Loss.** Jude hue guess ka target class uski gaadi ka label hai; baaki har guess ka "kuch nahi". $P = \max(1, \text{pairs ki ginti})$ ke saath:

$$\text{loss} = a \cdot \frac{\sum_i v_i \cdot (-\log p_i[\text{target}_i])}{\sum_i v_i} + \frac{b}{P} \sum_{\text{pairs}} \text{L1} + \frac{g}{P} \sum_{\text{pairs}} (1 - \text{GIoU})$$

Yahan $v_i$ jude hue guess ke liye 1 hai aur baaki har ek ke liye `w_empty`, aur logarithm natural wala hai.

**`match_and_loss(logits, boxes, labels, truths, w_class, w_box, w_giou, w_empty)` likho** jo costs ka sabse chhota sum aur loss return kare. Koi gaadi na ho to sum 0 hai. Sirf NumPy hai, isliye jodna tumhe khud likhna hai. Logits size mein 1000 tak jaate hain, aur loss sahi rehna chahiye. Har test mein sabse sasti saari jodiyan ek hi loss deti hain. Inputs ko mat badalna.
