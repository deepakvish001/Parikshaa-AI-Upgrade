Chhote autograd engine mein `cut()` method jodo, aur use aise loss mein lagao jiske target ko slope nahi milna chahiye.

Ek model race ke `n` legs mein har leg se pehle bacha hua time guess karta hai:

$$g_i = a \cdot \tanh(w x_i + b)$$

Yahan $x_i$ us leg ka ek number hai. Target hai is leg ke minutes $m_i$ plus model ka apna agla guess:

$$y_i = m_i + g_{i+1} \quad (i < n), \qquad y_n = m_n, \qquad \text{loss} = \frac{1}{n} \sum_{i=1}^{n} (g_i - y_i)^2$$

Guess $g_i$ target se seekhta hai, lekin **target ko nahi seekhna**: target ke roop mein $g_{i+1}$ sirf ek plain number hai, chahe wo usi `a`, `w` aur `b` se bana ho. Apni jagah $i+1$ par wo baaki guesses ki tarah hi seekhta hai.

Starter mein engine diya hai. `Entry` ek `value` aur `slope` rakhta hai aur yaad rakhta hai ki wo kaise bana. `+` aur `*` doosra `Entry` ya plain number lete hain, `**` plain number leta hai, aur `.tanh()` bhi hai. `loss.settle()` loss ka slope un saari entries mein jodta hai jinse loss bana.

**Do cheezein likho.**

1. Method `cut()`: same value wala **naya** `Entry` return karo jise kuch yaad na ho ki wo kaise bana. Purana entry jaisa tha waisa rahe.
2. `coach_loss(xs, minutes, a, w, b)`: `xs` aur `minutes` numbers ki lists hain, `a`, `w` aur `b` entries. Loss ko `Entry` ke roop mein return karo.
