Gupta Mithai Bhandar har Diwali order ko ek token number deta hai. Order slips counter ke paas ek spike par ek ke neeche ek latakti hain. Har slip sirf itna jaanti hai ki uske **theek neeche** kaun si slip latki hai. Slips `1` se `n` tak label ki tarah numbered hain; spike unhe kisi bhi label kram me rakh sakti hai.

`h` sabse upar wali slip hai. Har slip `i` ke liye, `next[i]` `i` ke theek neeche wali slip hai, ya `0` agar `i` aakhri hai. Spike par neeche jaate hue token numbers **kabhi neeche nahi jaate**: wo same rehte hain ya badhte hain.

Aaj shaam token printer atak gaya aur kuch slips ek se zyada baar chhap gayi. Rinku, jo dabbe pack karta hai, har token ki theek ek slip chahta hai. Same token wali saari slips me se wo sabse upar wali rakhta hai aur baaki nikaal deta hai, har ek ke aas-paas dhaaga jodte hue taaki baaki apna kram rakhein.

**Har spike ke liye print karo ki kitni slips hataayi gayi, aur phir bachi slips ke tokens, upar se neeche.**

Ek function `removeDuplicates(tok, nxt, head)` likho (Python aur C me: `remove_duplicates`) jo extra slips ko **sirf links badal kar** alag kare, `O(1)` extra memory ke saath, aur lautaye ki usne kitni slips hataayi. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** Sabse upar wali slip hamesha rehti hai: wo apne token ki pehli slip hai. Sirf uske neeche ke links badalte hain.
