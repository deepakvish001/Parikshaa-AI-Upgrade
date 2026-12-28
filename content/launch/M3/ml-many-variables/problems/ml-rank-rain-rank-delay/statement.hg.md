Ek station ke paas `n` dinon ki baarish millimetre mein aur shaam ki train ki deri minutes mein hai. 900 minute ki deri wala ek baadh ka din kisi bhi average ko bigaad sakta hai, isliye office sizes nahi lena chahta. Wo sirf **order** poochhta hai: kya zyada baarish wale dinon mein deri bhi zyada hai?

List ki har value ko uska **place** do: sabse chhoti ko 1, agli ko 2, aur aise hi `n` tak. Barabar values baant leti hain: unmein se har ek ko un places ka average milta hai jo wo milkar leti hain. Jaise list 30, 10, 30 ke places 2.5, 1, 2.5 hain.

Maano $a_k$ aur $b_k$ din $k$ ke places hain baarish ki list mein aur deri ki list mein, aur $\bar{a}$, $\bar{b}$ unke means. Jawab hai

$$\rho = \frac{\sum_{k} (a_k - \bar{a})(b_k - \bar{b})}{\sqrt{\sum_{k} (a_k - \bar{a})^2} \cdot \sqrt{\sum_{k} (b_k - \bar{b})^2}}$$

Ye 1 hai jab dono lists ka order bilkul ek jaisa ho, aur -1 jab order ulta ho.

**`order_match(rain, delay)` likho.** Dono 1-D float arrays hain, `n` values ke saath. $\rho$ ko ek number ki tarah return karo. Agar kisi ek list ki saari values barabar hon, to us list ka koi order nahi: `0` return karo. Inputs ko mat badalna. Ek case mein 50000 din ho sakte hain, isliye function tez bhi hona chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
