Ek film archive `n` films mein se har ek ko `d` numbers se batata hai, `X` ki ek row. Uske paas ek flat naksha bhi hai: `Y` ki row $i$ kaagaz par film $i$ ki jagah hai. Milti julti films naksha par paas honi chahiye. Films ko khiskane se pehle hum jaanna chahte hain ki har ek par kitna zor lag raha hai. Neeche saare logarithms base 2 ke hain, jab tak `ln` na likha ho.

**1. Data mein padosi.** Har film $i$ ki apni width $\sigma_i > 0$ hai. $D_{ij}$ ko `X` ki rows $i$ aur $j$ ki **squared** distance maano, tab

$$p_{j|i} = \frac{\exp(-D_{ij} / (2\sigma_i^2))}{\sum_{k \ne i} \exp(-D_{ik} / (2\sigma_i^2))}, \quad p_{i|i} = 0$$

Width aisi chunte hain ki film $i$ ke asli padosi utne hon jitne chahiye, yaani `perplexity`:

$$2^{H_i} = \text{perplexity}, \quad H_i = -\sum_{j \ne i} p_{j|i} \log_2 p_{j|i}$$

Jis term mein $p_{j|i} = 0$ ho, wo 0 gina jaata hai. $2^{H_i}$ width $\sigma_i$ ke saath badhta hai, isliye aisi width exactly ek hi hai.

**2. Jodiyon ki ek table.**

$$P_{ij} = \frac{p_{j|i} + p_{i|j}}{2n}$$

**3. Naksha par padosi.** $i \ne j$ ke liye $w_{ij} = 1 / (1 + \|y_i - y_j\|^2)$ aur $w_{ii} = 0$ lo, phir $Q_{ij} = w_{ij} / \sum_{k,l} w_{kl}$, jahan sum saari jodiyon par chalta hai.

**4. Gradient**, har film ke liye do numbers ki ek row:

$$G_i = 4 \sum_{j} (P_{ij} - Q_{ij}) \, w_{ij} \, (y_i - y_j)$$

Film par zor uski $G$ wali row ke **ulte** taraf lagta hai. $G$ hi return karo, zor nahi.

**`pull_and_push(X, Y, perplexity)` likho.** `n` widths, shape `(n, 2)` ka array `G`, aur ye mismatch return karo

$$\text{loss} = \sum_{i \ne j} P_{ij} \ln \frac{P_{ij}}{Q_{ij}}$$

jahan $P_{ij} = 0$ wali jodi 0 jodti hai. Widths itni theek nikaalo ki 6 decimals sahi aayein; search kaise karni hai, ye tumhari marzi. Inputs ko mat badalna.
