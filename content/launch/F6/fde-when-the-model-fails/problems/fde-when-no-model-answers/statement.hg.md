Sunday raat dono model providers 50 minute band the, aur airline ki bag chat sirf "Error" bolti rahi. Bag dhoondhne wala system poore time chal raha tha. Bag desk chalane wali Farida ne ab rules ki ek sheet likhi hai: kis tarah ke bag par kaunsa sentence bhejna hai. Iske liye model ki zaroorat nahi.

**`rule_answer(rules, bag)` likho.** Upar se **pehla** rule jo bag par fit ho, uske liye `{"rule": its name, "text": the filled sentence}` return karo.

Rule ek dict hai jisme `"name"`, `"when"` aur `"say"` hain. Rule tab fit hota hai jab dono baatein sach hon:

- **`when` ki har shart poori ho.** `when` bag ke field se us cheez tak jaata hai jo chahiye: ek value, ya values ki list jisme se koi bhi ek chalegi, ya `None`, jiska matlab hai ki bag mein wahan **koi** value na ho.
- **`say` ki har jagah bhari ja sake.** Jagah matlab braces mein field ka naam, jaise `{city}`. Agar kisi ek ke liye bhi bag mein value nahi hai, to rule fit nahi hota, aur tum agle rule par jaate ho.

Bag mein field ki value tab nahi hai jab field gayab ho ya `None` ho. Number `0` ek value hai.

Har jagah bag ki value jaisi hai waisi bharo. Passengers apna naam khud type karte hain, isliye value mein braces bhi ho sakte hain: unhe mat chhedo. Sheet ke aakhri rule ka `when` khaali hai aur usme koi jagah nahi hai, isliye ek rule hamesha fit hota hai.
