Us softmax classifier mein **bug dhoondho** jiska loss kabhi 0 ke paas nahi aata.

Har photo ek row $x$ hai aur $C$ classes mein se ek ki hai, 0 se. Model mein ek weight matrix $W$ `(d, C)` hai, aur logits $z = xW$ hain.

**`train(X, y, W, lr, steps)` ko** aise kaam karna chahiye. `X` ka shape `(n, d)` hai, `y` mein `n` sahi classes, $lr$ learning rate. `steps` steps mein se har ek mein, saari $n$ photos par:

- Logits ko chances banao aur abhi ke $W$ par mean cross entropy lo (natural log):

$$p_{ik} = \frac{\exp(z_{ik})}{\sum_{j} \exp(z_{ij})} \qquad L = -\frac{1}{n} \sum_{i=1}^{n} \log p_{i, y_i}$$

- $L$ note karo, phir $W$ ko is $L$ ke exact gradient ke ulta hilao:

$$W \leftarrow W - lr \cdot \nabla_W L$$

Final `W` aur note kiye losses return karo. Logits mein hazaaron ka farak ho sakta hai, aur har loss phir bhi finite hona chahiye. Inputs ko mat badalna.

Do functions sahi hain aur waise hi rehte hain. `softmax(Z)` logits ki har row ko chances banata hai. `cross_entropy(Z, y)` logits ki matrix leta hai aur mean cross entropy aur un logits ke hisaab se uska gradient deta hai.

**Log kya dekhte hain.** Training stable hai aur loss girta hai, lekin 10 classes ke saath 1.46 ke thoda upar atak jaata hai, chahe har photo full confidence se sahi padhi jaaye. Jo model pakka aur galat shuru hota hai wo mushkil se seekhta hai.

**Dhoondho kya galat hai aur `train` theek karo.**
