Ek detector har picture ke liye tay ginti ke guesses deta hai. Uske decoder mein kai layers hain, aur **har** layer guesses ka poora set deti hai jise train kiya jaata hai. Poore decoder ka training signal banao: jodiyan, losses aur wapas behne wala gradient.

### Setup

$K$ layers hain, batch mein $S$ pictures hain aur har picture ke liye $Q$ guesses. Layer $k$, picture $s$ aur guess $i$ ke liye decoder $C + 1$ raw scores deta hai (classes $0$ se $C - 1$, aur **aakhri** class "kuch nahi") aur ek box `(cx, cy, w, h)`: centre, chaudai aur oonchai, picture ke hisse ke roop mein. $p$ scores ka softmax hai.

Picture $s$ mein $M_s$ asli objects hain, $0 \le M_s \le Q$, har ek ki ek class aur usi form mein ek box. Asli objects har layer ke liye wahi hain.

Do boxes ke liye $I$ unka common area hai, $U$ dono milkar jitna area dhakte hain, aur $A$ dono ke aas paas ke sabse chhote seedhe box ka area. Box picture se bahar nikal sakta hai; kuch kaata nahi jaata. Phir

$$\text{GIoU} = \frac{I}{U} - \frac{A - U}{A}$$

aur $\text{L1}$ `cx, cy, w, h` ke absolute differences ka sum hai.

### Method

**Jodiyan.** Har layer aur har picture mein har asli object $j$ ko apna ek alag guess milta hai, $\pi(j)$. Aise saare tareekon mein se wo lo jiski in costs ka sum sabse chhota hai:

$$\text{cost}(i, j) = -a \cdot p_i[\text{class}_j] + b \cdot \text{L1}(i, j) - g \cdot \text{GIoU}(i, j)$$

Har layer sirf apne guesses se apni jodiyan banati hai.

**Ek layer ke losses.** Jodi wale guess ki target class uske object ki class hai, aur baaki har guess ki "kuch nahi". Guess ka weight $v$ jodi mein ho to 1 hai, warna $v_0$. Class loss layer ki **saari pictures ke saare guesses** par ek hi weighted mean hai:

$$L_{\text{class}} = \frac{\sum v_i \cdot (-\log p_i[\text{target}_i])}{\sum v_i}$$

Box losses saari pictures ki saari jodiyon ke sums hain, $D = \max(1, \sum_s M_s)$ se bhaag kiye hue:

$$L_{\text{box}} = \frac{1}{D} \sum \text{L1}, \qquad L_{\text{giou}} = \frac{1}{D} \sum (1 - \text{GIoU})$$

Logarithm natural wala hai. Decoder ka loss layers par $a \cdot L_{\text{class}} + b \cdot L_{\text{box}} + g \cdot L_{\text{giou}}$ ka sum hai, wahi $a$, $b$, $g$ jo costs mein hain.

**Gradient.** Har guess ke har raw score aur har box number ke liye decoder ke loss ka derivative nikalo. Jodiyan fixed maani jaati hain: $\pi$ ke chunav se kuch nahi behta.

### What is reported

Tumhare functions ke aas paas ka program har layer ke liye jodiyan print karta hai, pichhli layer se kitne objects ka guess badla (pehli layer ke liye 0), teeno losses, aur har class aur har box number ke liye saare guesses par joda hua gradient; ant mein decoder ka loss aur dono gradient arrays ki Euclidean lambai.

**Do functions likho, pehla doosre mein kaam aata hai:**

- `pair(cost)` `(Q, M)` shape ka array leta hai aur `(M,)` shape ka integer array return karta hai: har object ka guess. SciPy nahi hai.
- `decoder_loss(scores, boxes, classes, truths, a, b, g, v0)`: `scores` ka shape `(K, S, Q, C + 1)` hai, `boxes` ka shape `(K, S, Q, 4)`; `classes[s]` ka shape `(M,)` hai aur `truths[s]` ka shape `(M, 4)`. Return karo `pairs`, jahan `pairs[k][s]` wahi hai jo `pair` deta hai; `parts`, shape `(K, 3)`, har layer ka class, box aur GIoU loss; aur gradients `d_scores` aur `d_boxes`, `scores` aur `boxes` jaise shape ke.

Scores 900 tak bade hote hain aur losses sahi rehne chahiye. Inputs ko mat badalna.
