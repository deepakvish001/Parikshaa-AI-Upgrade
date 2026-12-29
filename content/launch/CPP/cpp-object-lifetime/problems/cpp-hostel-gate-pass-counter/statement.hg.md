Class `GatePass` likho, jo gine ki kitne kaagaz bahar hain aur ab tak kitne hostel passes issue hue.

- `GatePass()` naya pass issue karta hai. Pehle pass ka number 1, agle ka 2, waise aage.
- Pass copy karne par usi number ka duplicate banta hai. Duplicate ek kaagaz hai, par naya issue nahi.
- Destroy hua pass bahar wala kaagaz nahi rehta.
- `int number() const` number deta hai, `static int out()` abhi maujood kaagaz, `static int issued()` ab tak issue hue passes.

Program kaagazon ko ek list mein rakhta hai. Har request ke baad wo `out issued` print karta hai.
