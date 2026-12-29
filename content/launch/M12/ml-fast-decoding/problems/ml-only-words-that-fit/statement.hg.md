Aise model se likho jo sirf format (jaise JSON) me fit hone wale tokens chun sakta hai, format **states** ki table me diya hai.

State `0` shuruaat hai. `table[s, c]` state `s` me `alphabet` ka character number `c` padhne ke baad ka state hai, ya `-1` agar wo character wahan allowed nahi. `accept[s]` `1` hai jab text state `s` me khatam ho sakta hai.

Token chhoti string hai. State `s` me token **allowed** hai jab uske saare characters `s` se ek ke baad ek bina `-1` ya `alphabet` se bahar wale character ke padhe ja sakein. **End token** ka number `V` hai, vocabulary ke aakhri word ke baad; wo tabhi allowed hai jab `accept[s]` `1` ho.

Model do integer matrices se simulate hai. Step $i$ (0 se) me token $j$ ka score hai

$$z_{ij} = \sum_{a} H_{ia} \, E_{ja}$$

jahan $H$ me har step ki ek row aur $E$ me har token ki, end token aakhri. Scores pehle chune tokens par nirbhar nahi.

Har step me **sabse bade score** wala allowed token chuno; tie par sabse chhota token number. Phir uske characters ke baad wale state par jao. End token ke baad, $H$ ki aakhri row ke baad, ya koi token allowed na ho to ruko.

**`write_by_the_rules(alphabet, table, accept, vocab, H, E)` likho.** `alphabet` string hai, `vocab` `V` strings ki list, baaki integer arrays. Chune token numbers ki list (end token chuna ho to samet) aur aakhri state return karo. End token state nahi badalta.
