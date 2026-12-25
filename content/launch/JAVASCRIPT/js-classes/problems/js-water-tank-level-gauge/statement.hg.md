Hostel ki tanki mein `cap` litre paani aata hai. Staff use simple data ki tarah chalata hai, `tank.level = 40`, par **level hamesha `0` aur `cap` ke beech rehna chahiye**.

**Class `Tank` likho.** `new Tank(cap)` khaali hoti hai. Isme ye accessors hain:

- `level`: get aur set. `0` se neeche set ki value `0` ban jaati hai; `cap` se upar `cap` ban jaati hai.
- `free`: get aur set. Ye khaali jagah hai, `cap - level`. `free` set karne par level aisa hota hai ki khaali jagah utni ho, aur phir wahi limits lagti hain.
- `percent`: sirf get. Ye `level * 100 / cap` hai, neeche round kiya hua.
- `changes`: sirf get. Ye un sets (`level` ya `free` ke) ko ginta hai jinke baad level pehle se alag tha.

Class ke aas paas ka program likha hua hai. Wo `tank.percent = x` bhi try karta hai, jiska koi asar nahi hona chahiye.
