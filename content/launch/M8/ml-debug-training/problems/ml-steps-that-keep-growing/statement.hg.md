Ek lab din ke kuch numbers, jaise baarish aur trucks, se mandi mein pyaaz ka daam predict karti hai. Ek junior engineer ne training loop haath se likha hai, aur tum uska review kar rahe ho.

Row $x$ ke liye model kehta hai $\hat{y} = x \cdot w + b$, jahan $w$ mein har feature ka ek weight hai aur $b$ bias hai, ek number. `train(X, y, w, b, lr, epochs, size)` ko ye **karna chahiye**:

- Ek epoch saari rows se ek baar guzarta hai, diye hue kram mein, `size` rows ke batches mein. Aakhri batch mein bachi hui rows hoti hain, isliye wo chhota ho sakta hai.
- $m$ rows ke har batch ke liye (chhote batch ka bhi apna $m$), abhi ke $w$ aur $b$ par us batch ka mean squared error lo:

$$L = \frac{1}{m} \sum_{i=1}^{m} (x_i \cdot w + b - y_i)^2$$

- Uska gradient $w$ ke liye $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i) \, x_i$ hai aur $b$ ke liye $\frac{2}{m} \sum_i (x_i \cdot w + b - y_i)$.
- Phir dono ko saath mein badlo, har batch par ek baar: $w \leftarrow w - lr \cdot \nabla_w L$ aur $b \leftarrow b - lr \cdot \nabla_b L$, jahan $lr$ learning rate hai.

Aakhri `w` aur `b` return karo. `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `w` ka `(d,)`. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Ek batch aur ek epoch par jawab sahi hai. Zyada batches par daam asli value ke paar jhoolta hai aur wapas aata hai, har baar aur door, aur kisi step ke baad model har row par sahi ho jaaye, to bhi agle steps use wahan se door le jaate hain.

Program chalta hai. **Galti dhoondo aur `train` ko theek karo.** Baaki program sahi hai.
