Ek lab auto ride ki `k` cheezon ka andaaza lagati hai, jaise minutes aur kiraya, un `d` numbers se jo shuru mein pata hote hain. Ek junior engineer ne training loop likha hai, aur aap use review kar rahe ho.

Ride number $i$ (0 se) ke features $x_i$ hain, yaani `X` ki row $i$, shape `(n, d)`, aur sahi jawab $y_i$ hain, yaani `Y` ki row $i$, shape `(n, k)`. Model kehta hai $\hat{y} = xW + b$, jahan $W$ ka shape `(d, k)` aur $b$ ka shape `(k,)` hai.

`train(X, Y, W, b, lr, size, orders)` ko ye **karna chahiye**. `orders` mein har epoch ki ek row hai: ride numbers 0 se n − 1, us kram mein jismein wo epoch unhe dekhta hai. Ye hamesha di hui rides ke hi number hain. Har epoch mein:

- Us epoch ke kram mein rides par chalo, ek baar mein `size` rides. Aakhri batch mein jo bacha wo hota hai.
- $m$ rides ke har batch ke liye (uska apna $m$) errors $e_i = x_i W + b - y_i$ nikalo aur phir dono ko saath badlo, jahan $lr$ learning rate hai:

$$W \leftarrow W - lr \cdot \frac{2}{m} \sum_{i} x_i^\top e_i \qquad b \leftarrow b - lr \cdot \frac{2}{m} \sum_{i} e_i$$

- Epoch ke aakhri batch ke baad, abhi ke $W$ aur $b$ par saari $n$ rides ka loss likho:

$$L = \frac{1}{n} \sum_{i=0}^{n-1} \|x_i W + b - y_i\|^2$$

Aakhri `W`, aakhri `b` aur likhe hue losses ki list return karo. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Loss thoda girta hai aur phir ooncha hi rehta hai, training kitni bhi lambi ho. 2 km ki ride aur 12 km ki ride ko lagbhag ek hi andaaza milta hai, saari rides ke average ke paas. Data theek hai: doosri team ka program use achhe se seekh leta hai.

Program chalta hai. **Galti dhoondo aur `train` ko theek karo.**
