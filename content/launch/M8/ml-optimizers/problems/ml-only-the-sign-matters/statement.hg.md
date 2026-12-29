Aise updates se train karo jo momentum-mixed gradient ka sirf **sign** use karte hain.

`grads` `(T, d)` hai. Weights $w$ ke saath memory $m$ rakho, har weight ki ek, 0 se shuru. `mix` direction chunta hai, `hold` memory update karta hai. Step $t$, is order mein:

$$c_i = \text{mix} \cdot m_i + (1 - \text{mix}) \cdot g_{t,i}$$

$$w_i = w_i - \text{lr} \cdot (\text{sign}(c_i) + \text{decay} \cdot w_i)$$

$$m_i = \text{hold} \cdot m_i + (1 - \text{hold}) \cdot g_{t,i}$$

$\text{sign}(c)$ $1$, $-1$ ya $0$ hai. Dhyan do:

- $c$ is step se **pehle** wali memory use karta hai.
- Decay sign ke **bahar** hai aur is step se pehle wala weight use karta hai, to $\text{sign}(c_i)$ 0 ho tab bhi chalta hai.
- Memory raw gradient leti hai, na $c$ na sign.

**`sign_steps(grads, start, lr, mix, hold, decay)` likho.** `start` pehle weights ka 1-D array hai. `d` lambai ke do 1-D float arrays return karo: saare `T` steps ke baad weights aur memory. Inputs ko mat badalna: badle to program `input changed` print karta hai.
