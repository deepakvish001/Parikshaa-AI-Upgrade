Gaon ki paani ki tanki readings bhejti hai: kuch inputs, jaise pump ke ghante aur kitne gharon ko paani mila, aur paani ka level kitna gira. Linear model $\hat{y} = x \cdot w + b$ ko ye giravat seekhni hai. Har update se pehle saari rows dekhne ki jagah wo rows ka ek chhota batch dekhta hai.

Rows ke set $B$ ke liye loss, squared miss ke mean ka aadha hai:

$$L_B(w, b) = \frac{1}{2 |B|} \sum_{i \in B} (x_i \cdot w + b - y_i)^2$$

Training $w = 0$, $b = 0$ se shuru hoti hai aur epochs mein chalti hai. Epoch $e$ mein rows us kram mein li jaati hain jo `orders` ki row $e$ deti hai. Is kram ko aage se `size` rows ke batches mein kaata jaata hai; **aakhri batch chhota ho sakta hai**, aur wo bhi baaki batches ki tarah use hota hai. Har batch ke liye, baari baari:

$$w \leftarrow w - \eta \nabla_w L_B, \quad b \leftarrow b - \eta \frac{\partial L_B}{\partial b}$$

Dono slopes is update se pehle ki values par liye jaate hain. $\eta$ yani `lr`.

**`train_in_batches(X, y, orders, size, lr)` likho.** `X` ki shape `(n, d)`, `y` ki shape `(n,)` hai, aur `orders` `(E, n)` shape ka integer array hai jiski har row `0` se `n - 1` tak ke row numbers ka ek kram hai. `size` agar `n` se bada ho to saari rows ek hi batch hain. `(losses, w, b)` return karo: `losses` mein har epoch ke liye **saari** `n` rows par loss hai, us epoch ke ant ke weights ke saath; `w` aur `b` aakhri values hain. Inputs ko mat badalna.

Function ke aas paas ka program har poochhe gaye batch size ke liye wahi data ek baar train karta hai, hamesha shuru se, aur result print karta hai.
