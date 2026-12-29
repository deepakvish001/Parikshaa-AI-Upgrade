**`TransferDesk` class likho**, jo accounts ke beech paise bhejti hai jab kai threads yahi kar rahe hon.

`Account` interface diya hua hai. Har account ka apna lock hai.

- `int number()`: har account ka alag.
- `lock()` tab tak wait karta hai jab tak koi doosra thread ye account pakde hai, `unlock()` use chhodta hai. Ek thread account ko do baar lock kar sakta hai; phir do baar unlock karna hoga.
- `long balance()` aur `setBalance(long amount)`: **sirf tab jab call karne wala thread ye account pakde ho**. Warna program `unlocked` likhkar ruk jaata hai.

`Move` class bhi di hui hai: `from`, `to`, `amount`. Tumhari class ke teen methods hain:

- `boolean transfer(Account from, Account to, long amount)`: paise bhejta hai aur `true` deta hai. Jab `from` mein `amount` se kam ho, ya dono ek hi account hon, to kuch nahi badalta aur `false` milta hai.
- `boolean settle(List<Move> moves)`: list ke kram mein saare moves karta hai, ek hi step ki tarah. Baad wala move pehle wale ke laaye paise istemal kar sakta hai. Agar koi ek nahi ho sakta, upar bataye kaaran se, to **koi bhi** nahi hota aur `false` milta hai. Khaali list `true` deti hai.
- `long total(List<Account> accounts)`: **ek hi pal** ke balances ka jod. Jo account list mein do baar hai wo ek baar ginta hai.

Ye sach rehna chahiye:

- Threads kabhi gol chakkar mein ek doosre ka wait nahi karte, transfer kuch bhi ho.
- Method return kare to uske paas koi account pakda hua nahi hota, `false` dene par bhi.
- Jin do transfers ka koi account saanjha nahi, wo kabhi ek doosre ka wait nahi karte.
