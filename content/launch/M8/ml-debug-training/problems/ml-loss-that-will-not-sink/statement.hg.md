Ek lab answer sheets par haath se likhe marks padhti hai. Har photo numbers ki ek row $x$ hai aur $C$ kinds mein se ek ki hai, jo 0 se number hoti hain. Model mein ek weight matrix $W$ hai, shape `(d, C)`, aur photo ke scores (logits) $z = xW$ hain.

`train(X, y, W, lr, steps)` ko ye **karna chahiye**. `X` ka shape `(n, d)` hai, `y` mein `n` sahi kinds hain, aur $lr$ learning rate hai. `steps` steps mein se har ek mein, saari $n$ photos ke saath:

- Scores ko chances mein badlo, jahan $k$ kinds par chalta hai, aur abhi ke $W$ par mean cross entropy lo (natural log, $y_i$ photo $i$ ki sahi kind hai):

$$p_{ik} = \frac{\exp(z_{ik})}{\sum_{j} \exp(z_{ij})} \qquad L = -\frac{1}{n} \sum_{i=1}^{n} \log p_{i, y_i}$$

- $L$ ko likho, phir $W$ ko isi $L$ ke exact gradient ke ulta khiskao:

$$W \leftarrow W - lr \cdot \nabla_W L$$

Aakhri `W` aur likhe hue losses ki list return karo. Scores mein hazaaron ka farq ho sakta hai, aur tab bhi har loss finite hona chahiye. Inputs ko mat badalna.

Program ke do functions sahi hain aur waise hi rahenge. `softmax(Z)` scores ki har row ko chances mein badalta hai. `cross_entropy(Z, y)` **scores** ki matrix leta hai aur mean cross entropy aur unhi scores ke hisaab se uska gradient return karta hai.

**Logon ko kya dikhta hai.** Training stable hai aur loss girta hai, par 0 ke paas kabhi nahi pahunchta. 10 kinds ke saath wo 1.46 ke zara upar atak jaata hai, chahe har photo poore bharose ke saath sahi padhi jaaye. Jo model shuru mein pakka aur galat ho, wo lagbhag kuch nahi seekhta.

Program chalta hai. **Galti dhoondo aur `train` ko theek karo.**
