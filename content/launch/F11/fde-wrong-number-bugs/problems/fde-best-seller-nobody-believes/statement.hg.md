Dukaan band hote waqt ek bakery chain ke maalik ko ek message milta hai: aaj sabse zyada kya bika. Saari branches ke tills apni rows text mein bhejte hain, aur program unhe jodta hai.

**Customer ne kya dekha.** "Tumhara message kehta hai ki plum cake hamara best seller hai, 98 pieces ke saath. Aaj hamne 1,240 pav beche, aur pav pehle teen mein bhi nahi hai. Head baker mujh par hans raha tha." Message mein har quantity sahi hai. Jis din kam bikri ho, us din poora message sahi hota hai.

**`best_sellers(rows, top)` ko** aise kaam **karna chahiye**. Har row ek dict hai jisme `item` aur `qty` hai.

- `qty` text hai, jaisa till print karta hai: digits, kabhi hazaar ke baad comma (`"1,240"`), kabhi aage ya peeche ek space. Lautaye gaye pieces ki row mein minus hota hai (`"-6"`). `pieces(text)` ise poore number mein badalta hai aur sahi hai.
- Ek item kai rows mein ho sakta hai, har till ki ek. Uski rows judti hain.
- Sabse zyada pieces wala item pehle rakho. Barabar pieces wale items apne naam ke kram mein, A se Z, jaise Python strings ko compare karta hai.
- Jitne bike usse zyada pieces wapas bhi aa sakte hain. Aise item ka total zero se neeche hota hai, par wo bhi item hai: uski jagah ant mein hai.
- Pehle `top` items return karo, ya kam hon to saare, `[item, text]` ki list mein, jahan `text` wo total hai jo message dikhata hai, hazaar ke baad comma ke saath. `shown(n)` ye text banata hai aur sahi hai.

Program chalta hai. **Galti dhoondo aur `best_sellers` ko theek karo.**
