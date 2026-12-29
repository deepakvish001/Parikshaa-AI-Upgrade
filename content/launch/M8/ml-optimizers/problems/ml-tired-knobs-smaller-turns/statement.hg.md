Adagrad se train karo aur har weight ka effective rate batao.

`grads` `(T, d)` hai. Har weight $i$ ke liye uske **squared** gradients ka sum $s_i$ rakho, 0 se. Step $t$, is order mein:

$$s_i = s_i + g_{t,i}^2$$

$$r_i = \frac{\text{lr}}{\sqrt{s_i} + \text{eps}}$$

$$w_i = w_i - r_i \cdot g_{t,i}$$

To step lete waqt us step ka gradient pehle se sum mein hai. $r_i$ **effective rate** hai. `eps` root ke **baad** judta hai.

**`tired_knobs(grads, start, lr, eps)` likho.** `start` `d` pehle weights ka 1-D array hai. `d` lambai ke do 1-D float arrays return karo: saare `T` steps ke baad weights, aur aakhri step mein use hue effective rates. Jis weight ke saare gradients 0 the uska rate `lr / eps` hai.

Inputs ko mat badalna: badle to program `input changed` print karta hai.
