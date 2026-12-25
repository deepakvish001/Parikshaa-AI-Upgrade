Hospital ke ek ward mein screen par ek patient chart hai. Nurses use sirf **padhti** hain, aur kai ek saath padh sakti hain. Doctors us par **likhte** hain, aur likhne wala bilkul akela hona chahiye.

**Class `ChartLock` likho**: `void startRead() throws InterruptedException`, `void endRead()`, `void startWrite() throws InterruptedException` aur `void endWrite()`.

Rules:

- Reader turant andar aata hai agar koi writer andar nahi **aur koi writer wait bhi nahi kar raha**. Warna reader wait karta hai.
- Writer tab andar aata hai jab koi andar na ho aur usse pehle call karne wala har writer andar ja chuka ho ya haar maan chuka ho.
- Yaani chart khaali hote hi wait karta writer saare wait karte readers se pehle jaata hai. Writers **usi order mein jaate hain jismein unhone call kiya**. Jab koi writer na andar ho na wait mein, to saare wait karte readers ek saath andar aate hain.
- Wait karte writer ko **bulaya ja sakta hai**: uska thread interrupt hota hai, `startWrite` `InterruptedException` throw karta hai, aur uske baad wo writer ginti mein nahi. Jo readers ya writers sirf uski wajah se ruke the, wo turant aage badhen.

Busy-wait mat karo: wait karta thread blocked hona chahiye. Class ke aas paas ka program likha hua hai. Wo har insaan ke liye ek thread bhejta hai, aur har event ke baad saare threads ke shaant hone ka wait karke print karta hai ki andar kaun hai.
