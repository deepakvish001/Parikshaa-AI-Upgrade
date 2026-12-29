Bulk calls se list ke sabhi logon ko text karo, aur wo galat numbers dhoondo jinki wajah se service call refuse karti hai.

Ek dam office ko nadi ke neeche ke sabhi logon ko chetavani deni hai, par lists purani hain. Service texts nahi, **calls** ginti hai. Bulk call mein ek bhi number galat ho to wo **poori** call refuse karti hai aur nahi batati ki kaunsa number tha. Har insaan ke liye ek call se limit khatam ho jaayegi.

**`deliver(client, numbers, size)` likho.** `client.send(batch)` 1 se `size` numbers ki list leta hai, ek call karta hai aur return karta hai:

- `200`: list ke har number ko text mil gaya;
- `422`: list mein kam se kam ek number galat hai, aur list mein kisi ko text nahi mila.

Sahi number wale har insaan ko text **theek ek baar** milna chahiye.

Har list ke liye sirf `ceil(numbers / size) + 2 * w * k` calls hain. Yahan `w` galat numbers ki ginti hai, jo tumhe pata nahi, aur `k` sabse chhota poora number hai jisme `2 ** k >= size`. 1000 numbers, `size` 100 aur 3 galat ke liye ye `10 + 2 * 3 * 7 = 52` hai. Ek call zyada hui to program `too many calls` ke saath ruk jaata hai.

**Galat numbers ki list return karo**, kram kuch bhi ho.
