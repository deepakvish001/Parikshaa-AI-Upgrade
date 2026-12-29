Ek search ke saare results export karo, har page ke diye hue bookmark se aage badhte hue.

Purani chitthiyon ka ek archive searches ka jawab deta hai. Zyada tar mein export chal jaata hai; kuch mein beech mein hi mar jaata hai, aur archive sirf `unknown bookmark` kehta hai.

**`export_letters(client, q)` likho.** `q` search text hai. `client.get(address)` ek call karta hai. Address ek text hai:

- pehla page: `/letters?q=<search text>`
- baad ka har page: `/letters?q=<search text>&bookmark=<bookmark>`

Ye `{"letters": [...], "bookmark": "..."}` lautata hai. Bookmark agle page tak le jaata hai; `null` ka matlab ye aakhri page tha.

- Bookmark mein koi bhi nishaan ho sakta hai, aur archive ko **bilkul** wahi text wapas milna chahiye jo usne diya. Search text par bhi yahi baat lagti hai.
- Archive address ko waise hi padhta hai jaise har web server: `&` aur `=` fields ko alag karte hain, `#` par address khatam hota hai, `+` space padha jaata hai, aur `%` ke saath do hex digits UTF-8 text ka ek byte hain.
- Space aur ASCII ke bahar ke akshar mana hain.

**Saare letter numbers ki list return karo**, jis kram mein wo aate hain, chahe koi do baar aaye.
