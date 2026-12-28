**Interviewer:** "Ye program ek housing colony ki shaam ki bijli ka andaaza lagata hai. Ye ek seedhe guess se shuru karta hai aur use round dar round sudhaarta hai, aur har round ke baad apni training rows par error print karta hai. Wo error kabhi upar nahi jaana chahiye. Mere runs mein wo kuch rounds girta hai, aur phir chadhta hi jaata hai. Nayi rows ke guesses bhi bekaabu hain, training rows se copy ki hui row ke liye bhi. Ise theek karo."

Program ko ye karna chahiye. Pehla guess har row ke liye saare targets ka mean hai:

$$F_0(x) = \text{mean}(y)$$

Har round $k$ mein ek **stump** $h_k$ banta hai: ek column, ek cut, aur do numbers. Jis row ki us column mein value cut ke **barabar ya neeche** ho use left number milta hai, baaki har row ko right number. Stump us par fit hota hai jo abhi baaki hai, $y_i - F_{k-1}(x_i)$. Phir guess uske ek hisse se hilta hai:

$$F_k(x) = F_{k-1}(x) + \text{rate} \cdot h_k(x)$$

Round $k$ ke baad training error $(y_i - F_k(x_i))^2$ ka mean hai.

**`boost(x, y, x_new, rounds, rate)` ko theek karo.** Shapes hain `(n, d)`, `(n,)` aur `(m, d)`. Har round ke baad ka training error return karo, aur `x_new` ki har row ke liye aakhri round ke baad ka $F$. Inputs ko mat badalna.

Starter mein poora toota hua program hai. "`best_stump` sahi hai, maine use alag se test kiya hai, isliye use waise hi rehne do. `boost` mein galti ek se zyada hai."

Jaankari ke liye: `best_stump` kisi column ki do padosi alag values ke theek beech mein kaatta hai aur sabse chhote squared error wala cut leta hai. Jin cuts ka squared error sabse chhote se zyada se zyada `1e-6` door ho wo barabar maane jaate hain: tab sabse chhota column jeetta hai, phir sabse chhota cut. Agar kisi column mein do alag values na hon, to har row left jaati hai.
