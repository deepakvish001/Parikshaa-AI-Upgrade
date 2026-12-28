Ek lambe SMS mein sainkdon words hote hain, aur har class mein har word ka ek chhota chance hota hai. In sab chances ka product us sabse chhote number se bhi bahut neeche hota hai jo float mein aa sakta hai, isliye seedha product har class ke liye `0` ban jaata hai.

Tumhe har class $c$ ka prior $\pi_c$ milta hai (padhne se pehle ka chance) aur chances ki table $q_{c,j}$, har class $c$ aur har word ki jagah $j$ ke liye ek. Class $c$ ka weight $W_c$ hai $\pi_c$ guna uski row ke saare chances. Uska hissa hai

$$r_c = \frac{W_c}{\sum_{k} W_k}$$

**`class_shares(prior, P)` likho.** `prior` ki shape `(K,)` hai aur `P` ki `(K, F)`. `K` hisse aur total weight ka natural log, $\log \sum_{k} W_k$, return karo. Dono tab bhi sahi hone chahiye jab har $W_c$ float ke liye bahut chhota ho.

Koi prior ya chance theek `0` ho sakta hai. Tab us class ka weight 0 aur hissa 0 hai. Agar **har** class ka weight 0 ho, to hisson ki jagah priors waise ke waise return karo aur log ki jagah `-inf`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
