Page par har field ki value dhoondho, aur text mein theek wo jagah jahan wo likhi hai.

Customs broker ka clerk invoice ke field par click karke uski jagah chamakti dekhna chahta hai.

Page ka text apne columns rakhta hai. **Cell** line ka wo tukda hai jiske andar do space saath saath nahi hain aur jiske siron par space nahi hai. `Invoice No:  LX-20   Date` mein teen cells hain.

**`find_fields(lines, labels)` likho.** `labels` har field ke liye batata hai ki uska label kaise kaise likha jaata hai.

Cell tab **label cell** hai jab wo akela koi label ho, ya label, phir zyada se zyada ek space, phir `:`, aur uske baad text ho ya na ho. Capital letters se fark nahi padta. Isliye `Date of arrival: 4 May` label `Date` ka label cell nahi hai.

Field ke label cells upar se neeche dekho, aur ek line mein left se right. Value ye hai:

1. usi cell mein `:` ke baad ka text, siron ke spaces ke bina, agar kuch hai;
2. warna, cell mein `:` ho to usi line ka **agla cell**;
3. warna, `:` na ho to **theek neeche wali line** ka wo cell jiska kam se kam ek column label cell ke saath common ho; kai hon to sabse left wala.

2 ya 3 mein mila cell **kisi bhi** field ka label cell ho to wo value nahi hai, aur uski jagah koi aur cell nahi leta. Kisi jagah value na mile to field ke agle label cell par jao.

Ek dict **return karo** jisme har field ke liye `{"value", "line", "start", "end"}` ho, taaki `lines[line][start:end]` hi `value` ho, ya `None` agar value nahi mili.
