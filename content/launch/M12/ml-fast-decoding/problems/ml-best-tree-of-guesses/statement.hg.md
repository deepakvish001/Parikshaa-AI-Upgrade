Speculative decoding ke liye draft andazon ka best **tree** dhoondo: jisme time ki har unit me sabse zyada tokens milein.

Draft model agle token ke kai candidates deta hai, har ek ke neeche uske baad wale ke kai candidates, aur aage aise hi. Bada model poora tree ek call me check karta hai aur root se tab tak chalta hai jab tak koi child sahi ho.

Root wo text hai jo pehle se hai; wo guess nahi. Har node ke `B` tak children ho sakte hain, har rank ka ek. Rank `i` wala child `r[i - 1]` chance se sahi agla token hai, **agar uska parent sahi tha**, har node par same. Node ka zyada se zyada ek child sahi hota hai. Chances rank ke saath girti hain aur jod zyada se zyada 1.

Tree kisi bhi node par koi bhi ranks chhod sakta hai, par node ko parent chahiye. Bada model hamesha apna ek token jodta hai, to

$$\text{tokens} = 1 + \text{the expected number of right nodes in the tree}$$

$$\text{time} = 1 + c \cdot \text{depth} + v \cdot \text{nodes}$$

`nodes` guesses ginta hai, root ke bina. `depth` sabse gehre node ka level hai: root ka child level 1, aur bina guess wale tree ki depth 0.

**`best_tree(r, N, D, c, v)` likho.** Zyada se zyada `N` nodes aur `D` depth wale saare trees me tokens bhaag time sabse bada dhoondo. Ye speed, nodes ki ginti aur depth return karo. Sabse bade se `1e-9` ke andar wali speeds barabar hain: un trees me **sabse kam nodes**, phir **sabse kam depth** wala lo, aur usi tree ki speed do. Inputs ko mat badalna.

Saare numbers diye hain; asli machine par kuch time nahi hota.
