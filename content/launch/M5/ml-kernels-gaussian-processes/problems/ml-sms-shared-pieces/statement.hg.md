Ek app SMS messages ko chhaantta hai. Log `ok`, `okk` aur `okay` likhte hain, isliye poore words compare karna kaam nahi karta. App iske badle **tukde** compare karta hai: tukda yaani message ke koi bhi `k` saath saath wale characters, space bhi. Message `ok ok` mein length 2 ke chaar tukde hain: `ok`, `k␣`, `␣o`, `ok` (`␣` space hai).

Maan lo $N_s(u)$ batata hai ki tukda $u$ message $s$ mein kitni baar aata hai, overlap bhi ginte hue. Do messages ki kachchi likeness ye hai:

$$r(s, v) = \sum_{u} N_s(u) \cdot N_v(u)$$

Lambe messages sirf lambe hone se jeet jaate, isliye app divide karta hai:

$$k(s, v) = \frac{r(s, v)}{\sqrt{r(s, s) \cdot r(v, v)}}$$

Jis message mein `k` se kam characters hain, usme koi tukda nahi hai. Uski likeness har message se, **khud se bhi**, 0 hai.

**`message_likeness(texts, k)` likho.** `texts` `n` strings ki list hai. Har jode ke liye $k(s, v)$ wala `(n, n)` float array return karo. Har character jaisa hai waisa hi gina jaata hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
