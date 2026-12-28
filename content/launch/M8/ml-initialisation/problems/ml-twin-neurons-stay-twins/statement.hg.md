Ek team ne ek chaudi hidden layer ki shuruaat kuch neurons ko baar baar copy karke bhar di. Layer mein hazaaron neurons hain, phir bhi wo ek chhoti si layer ki tarah seekhti hai. Tum use train karoge aur ginoge ki usme sach mein kitne alag neurons hain.

Network mein $H$ neurons ki ek hidden layer hai aur wo har row ke liye ek number deta hai. Row $x_i$, neuron $j$ ke andar aane wale weights $w_j$ (`W` ki ek row) aur bahar jaane wala weight $a_j$ ho to:

$$h_{ij} = \tanh(w_j \cdot x_i), \quad \hat{y}_i = \frac{1}{H} \sum_{j=1}^{H} a_j h_{ij}, \quad e_i = \hat{y}_i - y_i$$

Loss $N$ rows par $e_i^2$ ka mean hai. Uske gradients ye hain:

$$\frac{\partial L}{\partial a_j} = \frac{2}{N H} \sum_i e_i h_{ij}, \quad \frac{\partial L}{\partial w_j} = \frac{2}{N H} \sum_i e_i a_j (1 - h_{ij}^2) x_i$$

Ek step dono gradients ko unhi purane weights aur saari rows se nikaalta hai, aur phir `a` aur `W` se `rate` guna gradient ghatata hai. Bias terms nahi hain.

**`train_twins(X, y, W, a, rate, steps)` likho.** `X` ki shape `(N, D)` hai, `y` ki `(N,)`, `W` ki `(H, D)` aur `a` ki `(H,)`. `steps` steps lo. Teen numbers return karo:

1. training ke baad kitne alag neurons hain. Do neurons ek jaise hain jab unke bahar jaane wale weights aur andar aane wale saare weights barabar hon (exact hisaab mein, float ke aakhri bit tak nahi),
2. pehle step se pehle ka loss,
3. aakhri step ke baad ka loss.

Inputs ko mat badalna. Jo neurons alag shuru hote hain, wo har test mein alag hi khatam hote hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
