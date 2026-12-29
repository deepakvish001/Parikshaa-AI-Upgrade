`scale_both(old, new)` theek karo, jo shop table ke har column (floor area, helpers, bills a day) ko **aam se kitne kadam door** mein badalta hai:

$$z = \frac{x - \mu}{\sigma}, \qquad \sigma = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2}$$

$x$ value hai, $\mu$ uske column ki $n$ values ka mean, aur $\sigma$ unka spread ($n$ se bhaag do, $n - 1$ se nahi).

`old` mein saalon se chal rahi dukaanein hain aur `new` mein is mahine khuli. Code bina error ke chalta hai aur purani table sahi aati hai, par:

- Jab nayi dukaan sirf ek ho to uski poori row `0` aati hai.
- Kisi purani dukaan jaisi hi facts wali nayi dukaan ko alag numbers milte hain.

**`scale_both(old, new)` theek karo.** Dono inputs unhi columns wale 2-D float arrays hain. Sahi jawab teen vaade nibhata hai:

- Purani table mein har column ka mean 0 aur spread 1.
- Ek column mein values ko kadam mein badalne ka ek hi rule: barabar values ko barabar kadam, dono tables mein.
- Agar saari purani dukaanon mein column ki ek hi value hai to spread 0 hai; dono tables mein us spread ki jagah `1` lo.

**Dono nayi tables return karo**, purani pehle. Inputs mat badalna.
