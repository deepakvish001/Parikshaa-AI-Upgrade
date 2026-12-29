**`Stay`, `NowOnly`, `AllNow` aur `OrderBook` classes likho**, jo ek share ke buyers aur sellers ko milati hain.

Do interfaces diye hue hain. `Terms` batata hai ki order ke saath kya hona chahiye: `mayStart(wanted, available)` **ek baar, kisi bhi trade se pehle** poocha jaata hai; `restWaits()` batata hai ki trade ke baad jo bacha wo book mein wait karta hai ya nahi. `Tape` mein `trade(buyId, sellId, price, quantity)` hai; har trade ke liye ise call karo, kram mein. Program ke paas apna tape aur apne terms hain.

- `Stay()`: hamesha shuru, bacha hua wait karta hai. `NowOnly()`: hamesha shuru, bacha hua hata diya jaata hai. `AllNow()`: tabhi shuru jab `available` kam se kam `wanted` ho.
- `OrderBook(tape)` khaali shuru hoti hai. Price poore rupaye mein hain.
  - `buy(id, price, quantity, terms)` aur `sell(id, price, quantity, terms)`: naya order. Return karta hai ki turant kitne shares trade hue, ya `-1` jab id is book mein pehle istemal ho chuki ho, chahe wo order hata diya gaya ho.
  - `left(id)`: order ke kitne shares abhi wait kar rahe hain, warna `0`.
  - `cancel(id)`: waiting order ko nikaalta hai aur return karta hai ki kitne shares bache the. `0` jab wo wait nahi kar raha.
  - `change(id, quantity)`: waiting order ke ab `quantity` shares bache hain. False jab wo wait nahi kar raha. Isse kabhi trade nahi hota.
  - `bids()` aur `asks()`: waiting buyers aur sellers, `price:quantity` texts mein, har price ka ek text jisme uske saare shares jude hain, sabse achha price pehle.

**Matching.** Buyer un waiting sellers ko accept karta hai jo uske price par ya usse neeche hain, seller un waiting buyers ko jo uske price par ya usse upar hain. `available` accept hone wale prices par wait kar rahe saare shares ka jod hai. Jo order shuru nahi ho sakta wo kuch trade nahi karta aur hata diya jaata hai. Warna wo sabse achhe price se trade karta hai (sabse sasta seller, sabse mehnga buyer), ek hi price par usse jo aage hai, jab tak wo poora na ho ya koi accept hone wala na bache. **Trade ka price us order ka hota hai jo wait kar raha tha.**

Ek price par baad mein aane wala order peeche khada hota hai. Zyada quantity wala change order ko apne price ke sab orders ke peeche bhejta hai; kam ya barabar wala apni jagah rakhta hai.

Python mein `Terms` ke methods `may_start` aur `rest_waits` hain.
