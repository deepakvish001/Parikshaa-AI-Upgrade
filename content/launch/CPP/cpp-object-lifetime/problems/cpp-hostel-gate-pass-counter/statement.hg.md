Hostel ka gate passes deta hai. Warden jaanna chahta hai ki kaagaz ke kitne tukde bahar hain, aur aaj tak kitne passes diye gaye.

**Class `GatePass` likho.**

- `GatePass()` naya pass deta hai. Pehle pass ka number 1, agle ka 2, aur aise hi aage.
- Pass copy karne se usi number ka duplicate banta hai. Duplicate kaagaz ka tukda hai, par naya issue nahi.
- Destroy hua pass ab bahar pada kaagaz nahi hai.
- `int number() const` number deta hai, `static int out()` abhi maujood kaagaz ke tukde, `static int issued()` aaj tak diye passes.

Program kaagaz ke tukdon ko ek list mein rakhta hai. Har request ke baad wo `out issued` print karta hai.
