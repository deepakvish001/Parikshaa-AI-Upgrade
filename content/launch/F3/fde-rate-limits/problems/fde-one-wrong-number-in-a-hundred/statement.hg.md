Ek dam office ko nadi ke neeche ke sabhi logon ko text karna hai. Service texts nahi, **calls** ginti hai, aur ek bulk call mein `size` tak numbers aa sakte hain, isliye pehla plan tha har sau logon ke liye ek bulk call. Par lists purani hain. Bulk call mein ek bhi number galat ho to service **poori** call refuse kar deti hai, kuch nahi bhejti, aur nahi batati ki kaunsa number tha. Doosra plan, har insaan ke liye ek call, aadhe gaon tak pahunchne se pehle limit kha jaata hai.

**`deliver(client, numbers, size)` likho.** `client.send(batch)` 1 se `size` numbers ki list leta hai, ek call karta hai aur return karta hai:

- `200`: list ke har number ko text mil gaya;
- `422`: list mein kam se kam ek number galat hai, aur list mein kisi ko text nahi mila.

Sahi number wale har insaan ko text **theek ek baar** milna chahiye. Galat numbers ki list return karo, kram kuch bhi ho, taaki office wahan cycle par aadmi bhej sake.

Har list ke liye calls ki ginti seemit hai: `ceil(numbers / size) + 2 * w * k`. Yahan `w` galat numbers ki ginti hai, jo tumhe pata nahi, aur `k` sabse chhota poora number hai jisme `2 ** k >= size`. 1000 numbers, `size` 100 aur 3 galat ke liye ye `10 + 2 * 3 * 7 = 52` hai. Usse ek call zyada hui to program `too many calls` ke saath ruk jaata hai.
