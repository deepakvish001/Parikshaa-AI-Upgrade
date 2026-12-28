Ek program ko jawab JSON mein chahiye, par language model kuch bhi likh sakta hai. Isliye har choice se pehle hum wo saare tokens chhupa dete hain jo form tod denge.

Form **states** ki ek table hai. State `0` shuruaat hai. `table[s, c]` wo state hai jo state `s` mein `alphabet` ka character number `c` padhne ke baad aati hai, ya `-1` agar wo character wahan allowed nahi. `accept[s]` `1` hai agar text state `s` mein khatam ho sakta hai.

Token ek chhoti string hai. State `s` mein token **allowed** hai agar uske saare characters `s` se ek ke baad ek padhe ja saken, bina `-1` ya `alphabet` ke bahar ka character mile. **End token** ka number `V` hai, vocabulary ke aakhri word se ek aage; wo tabhi allowed hai jab `accept[s]` `1` ho.

Model do integer matrices se simulated hai. Step $i$ (0 se) mein token $j$ ka score hai

$$z_{ij} = \sum_{a} H_{ia} \, E_{ja}$$

jahan $H$ mein har step ki ek row hai aur $E$ mein har token ki ek row, end token sabse aakhir mein. Score is par depend nahi karta ki pehle kya chuna gaya.

Har step mein **sabse bade score** wala allowed token chuno; tie ho to sabse chhota token number. Phir uske characters ke baad wali state par jao. End token ke baad, $H$ ki aakhri row ke baad, ya jaise hi koi bhi token allowed na ho, ruk jao.

**`write_by_the_rules(alphabet, table, accept, vocab, H, E)` likho.** `alphabet` ek string hai, `vocab` `V` strings ki list, baaki integer arrays hain. Chune hue token numbers ki list (end token chuna ho to uske saath) aur aakhri state return karo. End token state nahi badalta.
