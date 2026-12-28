Ek **manghadant report** mein, jo humne isi problem ke liye likhi hai, ek clinic patients ke records par model train karta hai, aise ki kisi ek record ke baare mein usse lagbhag kuch pata na chale. Neeche ka section batata hai ki training ka step kaise liya jaata hai aur privacy ka nuksaan, $\varepsilon$, kaise gina jaata hai. Results table bhi manghadant hai, aur usme ek row hai jiska $\varepsilon$ sahi ho hi nahi sakta. Method banao aur wo row dhoondho.

### Setup

$N$ records hain. Har step par har record akele apne dam par probability $q = B / N$ se **lot** mein aata hai, isliye $B$ lot ka wo size hai jiski **ummeed** hai; lot mein records ki asli ginti $m$ har step par badalti hai aur 0 bhi ho sakti hai. Ek **epoch** $N / B$ steps ka hai, aur $E$ epochs ki training mein $T = E \cdot N / B$ steps lagte hain, ek whole number. Saare logarithms natural hain.

### Method

**Ek step.** $g_1, \dots, g_m$ lot ke records ke gradients hain, har record ka ek vector. Har ek ko alag se zyada se zyada $C$ lambai tak kaata jaata hai:

$$\bar{g}_i = g_i \cdot \min\left(1, \frac{C}{\|g_i\|}\right)$$

jahan $\|g_i\|$ Euclidean lambai hai aur zero vector zero hi rehta hai. $u$ independent standard normal numbers ka vector hai aur $\sigma$ noise multiplier. **Sum** mein jodi gayi noise ka standard deviation $\sigma \cdot C$ hai, aur sum ko ummeed wale lot size se bhaag dete hain:

$$\theta \leftarrow \theta - \frac{\eta}{B} \cdot \left( \sum_{i=1}^{m} \bar{g}_i + \sigma \cdot C \cdot u \right)$$

Yahan $\eta$ learning rate hai. Khaali lot bhi apna step leta hai, sirf noise ke saath.

**Ek step ka bill.** Order $\alpha$, 2 se 64 tak ka whole number, ke liye ek step ki keemat hai

$$\rho(\alpha) = \frac{1}{\alpha - 1} \cdot \log \sum_{k=0}^{\alpha} \frac{\alpha!}{k! \cdot (\alpha - k)!} \cdot (1 - q)^{\alpha - k} \cdot q^k \cdot \exp\left(\frac{k^2 - k}{2 \sigma^2}\right)$$

jahan $0^0 = 1$ hai, jo $q = 1$ par kaam aata hai.

**Poori run ka bill.** Ek hi order par steps ki keemat judti jaati hai. Diye hue $\delta$ ke liye run ka reported number hai

$$\varepsilon = \min_{2 \le \alpha \le 64} \left( T \cdot \rho(\alpha) + \frac{\log(1 / \delta)}{\alpha - 1} \right)$$

### What is reported

Table mein har run ki ek row hai: $N$, $B$, $\sigma$, $E$ aur printed $\varepsilon$; saari rows ka $\delta$ ek hai. Ek ko chhod kar har row mein printed value upar wala $\varepsilon$ hai, 2 decimals par round kiya hua. Bachi hui row mein wo us $\varepsilon$ se **kam se kam 0.1** alag hai. Yahi wo row hai jo sahi nahi ho sakti. Uske $N$, $B$, $E$ aur $\delta$ sahi hain.

Is row ke liye wo **noise multiplier bhi nikalo jisse printed $\varepsilon$ sach ho jaata**, row ki baaki cheezein waisi hi rakhkar. Bada $\sigma$ hamesha chhota $\varepsilon$ deta hai, isliye aisa ek hi hai; wo 0.3 aur 60 ke beech hai.

**Teen functions likho:**

- `noisy_step(theta, grads, C, sigma, u, B, lr)` naye parameters return karta hai. `grads` ka shape `(m, p)` hai; `theta` aur `u` ka shape `(p,)`. Inputs ko mat badalna.
- `epsilon(q, sigma, T, delta)` $\varepsilon$ return karta hai.
- `audit(rows, delta)` `epsilon` ko kaam mein leta hai. Har row ek tuple `(N, B, sigma, E, printed)` hai. Saari rows ke sahi $\varepsilon$ ki list, galat row ka number 1 se ginkar, aur maanga gaya noise multiplier return karo.
