Draft model ko andazon ki ek hi line par daav lagana zaroori nahi. Wo ek **tree** de sakta hai: agle token ke liye kai candidates, unmein se har ek ke neeche uske baad wale ke kai candidates, aur aise hi aage. Bada model poore tree ko ek call mein check karta hai aur root se neeche chalta jaata hai, jab tak koi child sahi ho.

Root wo text hai jo hamare paas pehle se hai; wo andaza nahi hai. Har node ke `B` tak children ho sakte hain, har rank ka ek. Rank `i` ka child sahi agla token hai, iska chance `r[i - 1]` hai, **agar uska parent sahi tha**, aur ye tree ke har node par ek jaisa hai. Ek node ka zyada se zyada ek child sahi hota hai. Chances rank ke saath ghatte hain aur unka jod zyada se zyada 1 hai.

Tree kisi bhi node par koi bhi rank chhod sakta hai, par node ko apna parent chahiye. Bada model hamesha ek apna token jodta hai, isliye

$$\text{tokens} = 1 + \text{the expected number of right nodes in the tree}$$

$$\text{time} = 1 + c \cdot \text{depth} + v \cdot \text{nodes}$$

`nodes` andazon ki ginti hai, root ke bina. `depth` sabse gehre node ka level hai: root ka child level 1 par hai, aur bina andaze wale tree ki depth 0 hai. Draft model ko har level ke liye ek step chahiye, isliye depth ka time lagta hai.

**`best_tree(r, N, D, c, v)` likho.** Zyada se zyada `N` nodes aur zyada se zyada `D` depth wale saare trees mein tokens bhaag time ki sabse badi value dhoondo. Ye speed, tree ke nodes ki ginti aur uski depth return karo. Sabse badi speed se `1e-9` ke andar ki speeds uske barabar maani jaati hain: un trees mein **sabse kam nodes** wala lo, phir **sabse kam depth** wala, aur usi tree ki apni speed return karo. Inputs ko mat badalna.

Saare numbers diye gaye hain; kisi asli machine par time nahi naapa jaata.
