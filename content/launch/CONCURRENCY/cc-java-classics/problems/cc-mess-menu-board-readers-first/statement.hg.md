Hostel mess mein ek menu board hai. Bahut students ise **ek saath padh** sakte hain. Mess secretary aur uske helpers ise **dobara likhte** hain, aur jab koi ek likh raha ho tab board par aur koi nahi hona chahiye.

**Class `MenuBoard` likho** jisme `startRead()`, `endRead()`, `startWrite()` aur `endWrite()` hon. Har insaan ek thread hai.

- `startRead()` tab hi laut aata hai jab board par koi writer na ho.
- `startWrite()` tab lautta hai jab board par koi na ho **aur koi reader wait na kar raha ho**. Bhookhe students pehle.
- Sirf is wajah se reader ko nahi rokna ki koi writer wait kar raha hai.
- `startRead()` aur `startWrite()` bina busy loop ke wait karte hain; dono `end` calls unko jagate hain jo ab andar ja sakte hain.

Class ke aas paas ka program likha hua hai. Wo logon ko ek ek karke bhejta hai, board ko shaant hone deta hai, aur print karta hai ki kaun andar hai aur kaun wait kar raha hai.
