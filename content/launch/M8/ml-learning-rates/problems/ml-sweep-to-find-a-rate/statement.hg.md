Achha rate dhoondhne ke liye ek team ek chhota test run karti hai. Wo bahut chhote rate se shuru hota hai aur har step par rate **ek hi factor** se badhta hai. Har step ka loss likh liya jaata hai. Pehle kuch nahi hota, phir loss girta hai, aur ant mein rate itna bada ho jaata hai ki loss phat jaata hai. Achha rate wahan hai jahan loss sabse tezi se girta hai.

Tumhe record milta hai: $n$ values wala `losses`, pehla rate `lo` aur aakhri rate `hi`. Use is tarah padho.

**1. Rates.** Step $0$ par `lo` tha, step $n-1$ par `hi`. $x_i$ step $i$ ke rate ka base 10 wala logarithm hai.

**2. Smooth karo.** Losses mein noise hai. Smooth loss $s_i$ steps $0$ se $i$ tak ke losses ka weighted mean hai. Step $j$ ke loss ka weight $\text{beta}^{\,i-j}$ hai, aur weighted losses ke sum ko **in weights ke sum** se divide karte hain. $\text{beta} = 0$ ho to ye loss hi hai.

**3. Kaato.** Step 1 se aage chalo. Pehla step $i$ jisme $s_i > \text{factor} \cdot \min(s_0, \ldots, s_{i-1})$ ho, wahan run toota. Wo step aur uske baad ke sab hata do. Bache hue steps ki ginti `kept` hai (run kabhi na toota ho to $n$).

**4. Slopes.** Jis bache hue step ke dono taraf bhi bacha hua step ho, uska slope ye hai

$$d_i = \frac{s_{i+1} - s_{i-1}}{x_{i+1} - x_{i-1}}$$

**5. Chuno.** Record ke siron par bharosa nahi hai: sirf $\text{skip} \le i \le \text{kept} - 1 - \text{skip}$ wale steps chune ja sakte hain (`skip` kam se kam 1 hai). Sabse chhote slope wala step lo. Sabse chhote slope se $10^{-9}$ ke andar wale slopes uske barabar maane jaate hain, aur tab sabse chhota $i$ jeetta hai.

**`read_sweep(losses, lo, hi, beta, factor, skip)` likho.** `losses` 1-D float array hai. Chune hue step ke liye `(kept, i, x_i, d_i)` return karo. Agar koi step chuna nahi ja sakta, ya sabse chhota slope $-10^{-9}$ se neeche nahi hai, to `(kept, -1, 0.0, 0.0)` return karo.
