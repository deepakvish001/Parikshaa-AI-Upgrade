Hostel ke gate par `d` door sensors hain, aur ek chhota network unse andaaza lagata hai ki `k` tarah ke mehmaanon mein se kaun aaya. Batch `X` ka shape `(n, d)` hai, har visit ki ek row:

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

`W1` ka shape `(d, h)` hai, `b1` ka `(h,)`, `W2` ka `(h, k)` aur `b2` ka `(k,)`. Maximum hi ReLU hai, har cell par alag; theek 0 par uska slope 0 hai. Softmax scores `S` ki har row ko aise hisson mein badalta hai jinka sum 1 hai:

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

Loss $L$ **`n` rows par** $-\log p_y$ **ka mean** hai, natural log ke saath, jahan $y$ us row ki sahi tarah hai.

**`full_return(X, W1, b1, W2, b2, y)` likho.** `y` `(n,)` shape ka integer array hai jisme values 0 se `k - 1` tak hain. Paanch cheezein isi kram mein return karo: loss $L$, phir uske gradients `dW1`, `db1`, `dW2`, `db2`. Har gradient ka shape apne array jaisa hai, aur wo batata hai ki wo entry badhe to $L$ kitni tezi se badhta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
