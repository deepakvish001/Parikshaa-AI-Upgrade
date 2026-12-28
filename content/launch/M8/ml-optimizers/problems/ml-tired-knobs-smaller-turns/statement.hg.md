Sound desk par kuch knob poori shaam zor se ghumaye jaate hain aur kuch ko koi haath bhi nahi lagata. Jo knob bahut ghoom chuka hai use ab kam ghoomna chahiye, aur shaant knob ke turns bade hi rehne chahiye. Isliye har weight ko apna alag rate milta hai.

Tumhe saare steps ke gradients diye hain: `grads` ki shape `(T, d)` hai, har row ek step, har column ek weight. Har weight $i$ ke liye hum uske **squared** gradients ka sum $s_i$ rakhte hain. Wo 0 se shuru hota hai. Step $t$ ye karta hai, isi order mein:

$$s_i = s_i + g_{t,i}^2$$

$$r_i = \frac{\text{lr}}{\sqrt{s_i} + \text{eps}}$$

$$w_i = w_i - r_i \cdot g_{t,i}$$

Yaani step lete waqt us step ka gradient sum mein pehle se jud chuka hota hai. $r_i$ weight $i$ ka **effective rate** hai. Chhota number `eps` root ke **baad** judta hai.

**`tired_knobs(grads, start, lr, eps)` likho.** `start` shuru ke `d` weights ka 1-D array hai. Length `d` ke do 1-D float arrays return karo: saare `T` steps ke baad ke weights, aur aakhri step mein use hue effective rates. Jis weight ke saare gradients 0 the, uska rate `lr / eps` hai.

Inputs ko mat badalna: function ke aas paas ka program ye check karta hai aur badalne par `input changed` print karta hai.
