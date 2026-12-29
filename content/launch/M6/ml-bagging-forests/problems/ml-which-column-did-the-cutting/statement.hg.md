Forest ke variance ghataane ka credit columns mein baanto.

Tree `b` apne draw par train hua: `counts[b][i]` batata hai row `i` kitni baar nikli. 0 ho sakta hai, tab wo row us tree ke liye hai hi nahi. Teen baar nikli row neeche har jagah teen rows gini jaati hai.

Tree $b$ ke node $v$ ke liye $W_v$ us tak pahunchne wali drawn rows ki ginti hai aur $\text{Var}_v$ unke targets ka variance ($W_v$ se bhaag). Children $l$, $r$ wale split node $v$ ki fall hai

$$g_v = \frac{W_v}{W_{\text{root}}} \left( \text{Var}_v - \frac{W_l}{W_v} \text{Var}_l - \frac{W_r}{W_v} \text{Var}_r \right)$$

Bina rows wale node ka variance 0, aur bina rows wale split node ka $g_v = 0$.

1. Har tree mein har column ke split nodes par $g_v$ jodo.
2. Tree ke `d` jodon ko unke total se bhaag do, taaki jod 1 ho. Total `1e-9` se neeche ho to tree har column ko 0 deta hai.
3. Column ka credit **saare** trees par uska mean hai, sirf zeros dene wale bhi shaamil.

**`cut_credit(trees, X, y, counts)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `counts` ka `(B, n)`. **`d` credits** 1-D array mein **return karo**. Inputs mat badalna.

Tree `(feature, threshold, left, right)` ka tuple hai. Node 0 root hai, leaf mein `left = right = -1` (feature `-1`, threshold `0`), aur row left jaati hai jab `x[feature] <= threshold`. Baaki nodes kisi bhi kram mein numbered hain: child ka number parent se chhota ho sakta hai.
