Ek hostel ka paani ka pump har ghante apna load likhta hai. Zyada load wale ghante ke baad aksar phir zyada load aata hai: series mein apni hi goonj hai. Goonj ko naapo, use wazan mein badlo, aur un wazan se aage dekho.

$x_0, \ldots, x_{n-1}$ loads hain, $\bar{x}$ unka mean, aur $p$ matlab `order`.

**1. Goonj.** $k = 0, 1, \ldots, p$ ke liye series ko $k$ ghante khiski hui usi series se milao:

$$r_k = \frac{\sum_{t=k}^{n-1} (x_t - \bar{x})(x_{t-k} - \bar{x})}{\sum_{t=0}^{n-1} (x_t - \bar{x})^2}$$

Mean hamesha poori series ka hai, aur neeche wale sum mein hamesha saare $n$ terms hain. Isliye $r_0 = 1$.

**2. Wazan.** $a_1, \ldots, a_p$ nikalo jo ye $p$ equations poori karein, har $k = 1, \ldots, p$ ke liye ek:

$$\sum_{j=1}^{p} a_j \cdot r_{|k-j|} = r_k$$

**3. Forecast.** Har aane wala ghanta mean plus apne se pehle ke $p$ ghanton ki wazan wali doori hai, sabse paas wale ghante ke saath $a_1$:

$$\hat{x}_t = \bar{x} + \sum_{j=1}^{p} a_j (x_{t-j} - \bar{x})$$

Pehle aane wale ghante ke baad, jo loads abhi pata nahi unki jagah apne hi forecasts lo.

**`echo_forecast(load, order, steps)` likho.** `load` 1-D float array hai. Teen 1-D arrays return karo: $r_1, \ldots, r_p$; phir $a_1, \ldots, a_p$; phir `steps` forecasts. Agar **saare loads barabar** hon, to milane ko kuch nahi hai: har $r$ aur har $a$ 0 hai, aur har forecast wahi load hai. Input ko mat badalna.
