Ek kirana chain ke paas table hai jisme har dukaan ki ek row hai aur har baat ka ek column: floor area, helpers, din ke bills. Alag baaton ke size bahut alag hain, isliye program har column ko **usual se kitne steps** mein badalta hai:

$$z = \frac{x - \mu}{\sigma}, \qquad \sigma = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_i - \mu)^2}$$

Yahan $x$ ek value hai, $\mu$ uske column ki $n$ values ka mean hai aur $\sigma$ unka spread ($n$ se divide karo, $n - 1$ se nahi).

`scale_both(old, new)` ko wo dukaanein milti hain jo chain saalon se chala rahi hai, aur wo jo is mahine khuli hain, aur wo dono tables steps mein return karta hai. Editor ka code bina error ke chalta hai, aur old table sahi nikalti hai. Par team ko do ajeeb baatein dikhti hain:

- Jab sirf ek dukaan nayi ho, to uski poori row `0` hoti hai.
- Jis nayi dukaan ki baatein kisi purani dukaan jaisi hi hain, use us purani dukaan se alag numbers milte hain.

**`scale_both(old, new)` ko theek karo.** Dono inputs 2-D float arrays hain jinke columns same hain. Sahi jawab teen vaade rakhta hai:

- Old table mein har column ka mean 0 aur spread 1 hai.
- Ek column ke andar ek hi rule values ko steps mein badalta hai: barabar values ko barabar steps, dono tables mein.
- Agar kisi column mein saari purani dukaanon ki ek hi value ho, to uska spread 0 hai; us spread ki jagah `1` lo, dono tables mein.

Dono nayi tables return karo, old pehle. Inputs ko mat badalna.
