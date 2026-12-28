Fare model pichhle saal ki rides par train hua tha. Har hafte team dekhti hai ki aaj ki rides ab bhi waisi hi hain ya nahi: har feature ka ek number, jo batata hai ki uski values kitni khisak gayi hain.

Ek feature ke liye purani table ki wo values lo jo missing nahi hain, sort karke: $v_0 \le v_1 \le \dots \le v_{n'-1}$.

- **Edges.** $i = 1, \dots, b-1$ ke liye jagah $\lfloor i \cdot n' / b \rfloor$ ki value ek edge hai. Barabar edges ek hi baar rakhi jaati hain. $n' = 0$ ho to koi edge nahi.
- **Bins.** Value us number ke bin mein jaati hai "kitni edges usse chhoti ya barabar hain". Missing values (`nan`) ka apna ek aur bin hai, jo tab bhi hota hai jab kuch missing na ho. Isliye $e$ alag edges ho to $K = e + 2$ bins hain.
- **Hisse.** Khaali bin nuksaan na kare, isliye har ginti mein aadhi row extra judti hai. Table ki $N$ rows mein se $c_j$ bin $j$ mein hon (missing rows bhi $N$ mein gini jaati hain) to:

$$p_j = \frac{c_j + 0.5}{N + 0.5 \cdot K}$$

- **Shift.** $p$ purani table se aur $q$ nayi se, **unhi bins** mein, natural logarithm ke saath:

$$\text{shift} = \sum_{j=1}^{K} (q_j - p_j) \cdot \log\frac{q_j}{p_j}$$

**`moved_most(old, new, b)` likho.** `old` ka shape `(n, f)` hai aur `new` ka `(m, f)`: ek row ek ride, ek column ek feature. `f` shifts ka float array aur sabse bade shift wale feature ka number return karo, ginti 0 se. Jo shifts sabse bade se `0.000000001` ke andar hon wo uske barabar hain, aur sabse chhota feature number jeetta hai. Inputs ko mat badalna.
