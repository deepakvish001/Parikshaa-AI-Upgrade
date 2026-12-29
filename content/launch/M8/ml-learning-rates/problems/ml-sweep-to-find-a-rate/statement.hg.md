Aise test run se, jisme rate har step par **same factor** se badhta hai, wo rate chuno jahan loss sabse tezi se girta hai.

`losses` mein $n$ values hain; pehla rate `lo` tha, aakhri `hi`.

**1. Rates.** Step $0$ ne `lo`, step $n-1$ ne `hi` use kiya. $x_i$ step $i$ ke rate ka base 10 logarithm hai.

**2. Smooth.** $s_i$ steps $0$ se $i$ ke losses ka weighted mean hai. Step $j$ ka weight $\text{beta}^{\,i-j}$ hai, aur weighted sum **in weights ke sum** se divide hota hai. $\text{beta} = 0$ par ye loss khud hai.

**3. Kaato.** Step 1 se aage, pehla step $i$ jahan $s_i > \text{factor} \cdot \min(s_0, \ldots, s_{i-1})$ ho, wahin run toota. Wo aur baad ke saare steps hata do. `kept` bache steps ki ginti hai (kabhi na toota to $n$).

**4. Slopes.** Jis rakhe step ke dono taraf rakha step ho:

$$d_i = \frac{s_{i+1} - s_{i-1}}{x_{i+1} - x_{i-1}}$$

**5. Chuno.** Sirf $\text{skip} \le i \le \text{kept} - 1 - \text{skip}$ wale steps chune ja sakte hain (`skip` kam se kam 1). Sabse chhota slope lo. Sabse chhote ke $10^{-9}$ andar wale barabar hain; tab chhota $i$ jeetta hai.

**`read_sweep(losses, lo, hi, beta, factor, skip)` likho.** `losses` 1-D float array hai. `(kept, i, x_i, d_i)` return karo. Koi step na chun sako, ya sabse chhota slope $-10^{-9}$ se neeche na ho, to `(kept, -1, 0.0, 0.0)` return karo.
