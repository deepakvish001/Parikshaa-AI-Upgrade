Ek scooter repair chain ne ek forest train kiya jo repair bill batata hai. Uske har split ne apni dono taraf ke bills ko aapas mein zyada milta-julta banaya. Chain iska credit columns mein baantna chahti hai: age, kilometres, brand code waghairah.

Har tree apne alag lucky draw par train hua: `counts[b][i]` batata hai ki tree `b` ke liye bill `i` kitni baar nikla. Ye 0 ho sakta hai, tab us tree ke liye wo row hai hi nahi. Teen baar nikli row neeche har jagah teen rows gini jaati hai.

Tree $b$ ke node $v$ ke liye $W_v$ un nikli hui rows ki ginti hai jo wahan pahunchti hain, aur $\text{Var}_v$ unke bills ka variance ($W_v$ se bhaag). Split node $v$, jiske bachche $l$ aur $r$ hain, ye giraavat laata hai:

$$g_v = \frac{W_v}{W_{\text{root}}} \left( \text{Var}_v - \frac{W_l}{W_v} \text{Var}_l - \frac{W_r}{W_v} \text{Var}_r \right)$$

Jis node mein koi row nahi, uska variance 0 hai, aur bina row wale split node ka $g_v = 0$ hai.

1. Har tree mein, har column ke split nodes ka $g_v$ jodo.
2. Tree ke `d` sums ko unke total se bhaag do, taaki wo judkar 1 banein. Total `1e-9` se kam ho to ye tree har column ko 0 deta hai.
3. Column ka credit **saare** trees par uska mean hai, un trees ko bhi ginkar jinhone sirf zero diye.

**`cut_credit(trees, X, y, counts)` likho.** `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `counts` ka `(B, n)`. `d` credits ek 1-D array mein return karo. Inputs ko mat badalna.

Tree arrays ka tuple hai `(feature, threshold, left, right)`. Node 0 root hai, leaf mein `left = right = -1` hota hai (feature `-1` aur threshold `0`), aur row left jaati hai jab `x[feature] <= threshold` ho. Baaki nodes ke number kisi bhi kram mein hain: bachche ka number parent se chhota ho sakta hai.
