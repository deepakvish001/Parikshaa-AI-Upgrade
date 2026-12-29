`best_sellers` ki galti dhoondo aur theek karo: wo ek bakery chain ke aaj sabse zyada bike items ki list deta hai.

**Customer ne kya dekha.** "Tumhara message kehta hai ki plum cake best seller hai, 98 pieces ke saath. Hamne 1,240 pav beche, aur pav pehle teen mein bhi nahi hai." Message mein har quantity sahi hai. Kam bikri wale din poora message sahi hota hai.

**`best_sellers(rows, top)` ko** aise kaam **karna chahiye**. Har row ek dict hai jisme `item` aur `qty` hai.

- `qty` till ka text hai: digits, kabhi hazaar ke baad comma (`"1,240"`), kabhi aage ya peeche ek space. Lautaye gaye pieces mein minus hota hai (`"-6"`). `pieces(text)` ise poore number mein badalta hai aur sahi hai.
- Ek item kai rows mein ho sakta hai, har till ki ek. Unhe jodo.
- Sabse zyada pieces wala item pehle. Barabar items naam ke kram mein, jaise Python strings ko compare karta hai.
- Total zero se neeche ho sakta hai. Aisa item bhi list ke kram mein aata hai, ant mein.

Pehle `top` items **return karo**, ya kam hon to saare, `[item, text]` ki list mein. `text` total hai, hazaar ke baad comma ke saath; `shown(n)` ise banata hai aur sahi hai.
