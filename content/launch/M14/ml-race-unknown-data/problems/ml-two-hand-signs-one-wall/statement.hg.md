Ek mele ke show mein khiladi card se kate **haath ke ishaare** uthate hain, har ek ke peeche ek torch hoti hai. Ishaara deewar par ek chhoti tasveer ban kar chamakta hai. Tumhe deewar ki kuch photos milti hain jinmein **ek hi** ishaara hai, uske number ke saath. Jo photos padhni hain, unmein **do alag khiladi ek saath do alag ishaare dikhate hain**, aur jahan roshni par roshni padti hai wahan wo jud jaati hai.

**Aisi har photo ke dono ishaare batao.** Koi bhi tareeka chalega; sirf score gina jaata hai.

Show ka cameraman data ke baare mein ye kehta hai:

- Har ishaare ke beech mein wahi hatheli hai; sirf ungliyan alag hain.
- Dono torch barabar tez nahi hain. Kamzor torch ki roshni doosri ki aadhi se bhi kam ho sakti hai.
- Ek ishaare wali photo mein khiladi theek beech mein khada tha. Do wali mein har khiladi ek cell baayein ya daayein aur ek cell upar ya neeche ho sakta hai, dono apni apni tarah se.
- Maidan ki lights bhi deewar par padti hain, ek taraf zyada aur doosri taraf kam, aur har photo mein alag tarah se. Camera thode daane bhi jod deta hai.

**`read_two_signs(train, labels, photos, side, k)` likho.** `train` aur `photos` float arrays hain, har row mein ek photo, `side * side` brightness values, deewar ki row ke baad row, upar se. `labels` mein `train` ki har row ka ishaara (`0` se `k - 1`) hai. `(len(photos), 2)` shape ka whole-number array return karo; ek row mein dono ishaaron ka kram koi bhi ho sakta hai.

Judge ek test file ke saare cases ko ek saath leta hai:

$$\text{score} = \frac{\text{photos with both signs right}}{\text{all photos to be read}}$$

File tab accept hoti hai jab score **kam se kam 0.85** ho. Samples mein dikhaye jawab hamare apne solution ke hain; tumhare alag ho sakte hain.

Case ki pehli line ek ticket hai. Uske pehle do numbers judge ki raseed hain aur unmein koi ishaara chhupa nahi hai.
