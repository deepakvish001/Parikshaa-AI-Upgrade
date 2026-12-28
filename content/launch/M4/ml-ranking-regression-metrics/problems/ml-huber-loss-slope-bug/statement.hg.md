Kochi ki ek cab app trip ka time guess karna seekhti hai. Baadh ki wajah se kuch trips mein ghante lagte hain, aur squared miss mein wahi kuch trips poori training par raaj karti hain. Isliye team ek naram loss use karti hai: miss $r = p - y$ (guess minus truth) aur limit $\delta > 0$ (delta) ke liye

$$H_\delta(r) = \frac{1}{2} r^2 \quad \text{if } |r| \le \delta$$

$$H_\delta(r) = \delta \cdot \left(|r| - \frac{\delta}{2}\right) \quad \text{if } |r| > \delta$$

Chhote miss square hote hain, bade miss seedhi line par badhte hain, aur dono hisse bina uchhaal ke milte hain.

Team ko har limit ke liye do numbers chahiye: $n$ trips par **mean loss**, aur **slope**, yaani guess $p$ ke hisaab se $H_\delta(r)$ ke derivative ka trips par mean. Positive slope ka matlab hai ki guess kam karne se loss ghatega.

Editor mein rakha program **toota hua** hai. Team ne do baatein dekhi:

- ek guess dheere dheere truth se door jaaye, to $|r| = \delta$ par loss achanak upar uchhalta hai;
- jab zyadatar guess bahut **kam** hote hain, to training unhe aur neeche dhakelti hai.

**`gentle_loss(guess, truth, deltas)` ko theek karo.** `guess` aur `truth` `n` lambai ke 1-D float arrays hain, `deltas` 1-D float array hai. `deltas` jitne lambe do 1-D arrays return karo: mean loss aur slopes. Inputs ko mat badalna. Toota program sample 1 mein hi fail hota hai.
