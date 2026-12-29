Harsh purani chitthiyon par kaam karta hai. Archive unmein search karne deta hai, aur tumhare code ko ek search ke saare results export karne hain. Zyada tar searches mein export chal jaata hai. Kuch mein beech mein hi mar jaata hai, aur archive sirf `unknown bookmark` kehta hai.

**`export_letters(client, q)` likho.** `q` search text hai. Saare letter numbers ki list return karo, jis kram mein wo aate hain, chahe koi do baar aaye.

`client.get(address)` ek call karta hai. Address ek text hai:

- pehla page: `/letters?q=<search text>`
- baad ka har page: `/letters?q=<search text>&bookmark=<bookmark>`

Ye `{"letters": [...], "bookmark": "..."}` lautata hai. Bookmark agle page tak le jaata hai; `null` ka matlab ye aakhri page tha. Bookmark kis cheez se bana hai, ye archive ka apna maamla hai: usmein koi bhi nishaan ho sakta hai, aur archive ko **bilkul** wahi text wapas milna chahiye jo usne diya. Search text par bhi yahi baat lagti hai, aur wo har address mein hona chahiye.

Archive address ko waise hi padhta hai jaise har web server: `&` aur `=` fields ko alag karte hain, `#` par address khatam hota hai, `+` space padha jaata hai, aur `%` ke saath do hex digits UTF-8 text ka ek byte hain. Space aur ASCII ke bahar ke akshar mana hain.

Function ke aas paas ka program archive ban jaata hai. Wo tumhara return kiya hua aur calls ki ginti print karta hai, ya wo wajah jis se archive ne mana kiya.
