`boost(x, y, x_new, rounds, rate)` theek karo. Ye colony ka shaam ka bijli use andazta hai: flat guess se shuru karke round-round sudharta hai. Training error kabhi badhna nahi chahiye, par pehle girta hai, phir chadhta hai, aur nayi rows ke guess ajeeb hain, training se copy ki row ke bhi.

**Ise kya karna chahiye.** `x` `(n, d)`, `y` `(n,)`, `x_new` `(m, d)`. Har row ka pehla guess:

$$F_0(x) = \text{mean}(y)$$

Round $k$ ek **stump** $h_k$ banata hai: ek column, ek cut, do numbers. Jis row ki us column mein value cut **ke barabar ya neeche** ho use left number milta hai, warna right. Stump abhi jo baaki hai, $y_i - F_{k-1}(x_i)$, par fit hota hai. Phir

$$F_k(x) = F_{k-1}(x) + \text{rate} \cdot h_k(x)$$

Round $k$ ke baad error $(y_i - F_k(x_i))^2$ ka mean hai.

`best_stump` sahi aur tested hai, use chhod do: wo column ki paas-paas ki alag values ke beech aadhe mein cut karta hai aur sabse chhota squared error leta hai; sabse chhote se `1e-6` ke andar wale errors barabar, tab sabse chhota column, phir sabse chhota cut. Kisi column mein do alag values na hon to har row left jaati hai. `boost` mein ek se zyada galti hai.

**Har round ke baad training error, aur `x_new` ki har row ke liye aakhri round ke baad $F$ return karo.** Inputs ko mat badalna.
