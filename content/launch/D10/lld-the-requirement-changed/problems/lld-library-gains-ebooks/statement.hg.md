**Chalti hui `Library` ko badhao taaki wo kisi bhi tarah ka item udhaar de sake**, aur naya item `Ebook` likho. Tumhare editor ka code paper books pehle se deta hai, par copies, due days aur fines library khud ginti hai.

Do interfaces diye hue hain. `Item` mein ye hain:

- `title()`
- `lend(day)`: us din loan shuru karta hai aur use `Loan` ke roop mein deta hai, ya kuch nahi deta (Python `None`, warna `null` ya `nullptr`) jab abhi udhaar nahi diya ja sakta.

`Loan` mein ye hain:

- `due()`: loan ka aakhri din.
- `isOpen(day)`: kya us din item ab bhi reader ke paas hai.
- `giveBack(day)`: loan khatam karta hai aur fine rupayon mein deta hai.

Items:

- `PaperBook(title, copies)`: dene ke 14 din baad due. Loan tab tak open hai jab tak wapas na ho, chahe kitni bhi der ho. Fine due day ke baad har din ka `2` hai.
- `Ebook(title, seats, total)`, naya: 7 din baad due. Loan due day tak open hai, wo din bhi, jab tak pehle wapas na ho; **phir apne aap khatam ho jaata hai**. Koi fine nahi. Ek waqt mein zyada se zyada `seats` loans open hote hain, aur poori zindagi mein zyada se zyada `total` loans bante hain. Jaldi wapas karne se seat khaali hoti hai, par `total` mein se kuch wapas nahi milta.

`Library(limit)`:

- `addItem(item)` `false` deta hai jab is title ka item pehle se ho.
- `lend(member, title, day)` pehla word deta hai jo sahi baithe: `unknown` (aisa title nahi), `has` (member ke paas iska open loan hai), `limit` (member ke `limit` open loans hain), `late` (member ka koi open loan hai jiska due day nikal chuka), `none` (item abhi nahi diya ja sakta), warna `ok`.
- `giveBack(member, title, day)` fine deta hai, ya `-1` jab member ke paas is title ka open loan na ho.
- `loans(member, day)` open loans `title:due` texts ke roop mein deta hai, dene ke kram mein.

Refuse hua `lend` kuch kharch nahi karta. Days kabhi kam nahi hote. Program ke paas apna ek item hai, `BoardGame`.

Python mein methods ke naam `is_open`, `give_back` aur `add_item` hain.
