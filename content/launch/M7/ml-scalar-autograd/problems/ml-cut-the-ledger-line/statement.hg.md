Ek relay race mein `n` legs hain. Har leg se pehle ek chhota model guess karta hai ki race khatam hone mein kitne minutes bache hain:

$$g_i = a \cdot \tanh(w x_i + b)$$

Yahan $x_i$ us pal team ke baare mein ek number hai. Model ko train karne ke liye coach $g_i$ ko ek **target** se milata hai: is leg ke minutes $m_i$ plus agle leg se pehle model ka apna guess. Aakhri leg ke baad kuch nahi bachta.

$$y_i = m_i + g_{i+1} \quad (i < n), \qquad y_n = m_n, \qquad \text{loss} = \frac{1}{n} \sum_{i=1}^{n} (g_i - y_i)^2$$

Guess $g_i$ ko target se seekhna hai, par **target ko nahi seekhna**: target ke roop mein $g_{i+1}$ sirf ek plain number gina jaata hai, chahe wo unhi `a`, `w` aur `b` se bana ho. Apni jagah $i+1$ par wo har doosre guess ki tarah seekhta hai.

Starter mein engine diya hai. `Entry` ek `value` aur ek `slope` rakhti hai aur yaad rakhti hai ki wo kaise bani; `+` aur `*` doosri `Entry` ya plain number lete hain, `**` plain number leta hai, aur `.tanh()` bhi hai. `loss.settle()` loss ka slope har us entry mein jodta hai jisse loss bana hai.

**Do cheezein likho.**

1. Method `cut()`: ye usi value wali ek **nayi** `Entry` return karta hai jise kuch yaad nahi ki wo kaise bani. Purani entry jaisi thi waisi rehti hai.
2. `coach_loss(xs, minutes, a, w, b)`: `xs` aur `minutes` numbers ki lists hain, `a`, `w` aur `b` entries hain. Loss ko ek `Entry` ke roop mein return karo.

Tumhare code ke aas paas ka program tumhare loss par `settle()` bulata hai aur loss aur `a`, `w`, `b` ke slopes print karta hai.
