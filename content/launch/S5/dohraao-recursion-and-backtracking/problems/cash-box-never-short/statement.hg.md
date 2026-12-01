Pooja Nagpur ki college canteen ka hisaab rakhti hai. Canteen me ek cash box hai. Subah usme `c` rupees hote hain.

Kal canteen me `n` cash entries hui. **Positive** entry wo cash hai jo aaya (ek sale). **Negative** entry wo cash hai jo gaya (doodhwale ko paise, bread supplier ko change). Pooja ke paas amounts ki list hai, par wo bhool gayi ki wo kis kram me hui thin.

Box wo paise nahi de sakta jo uske paas nahi hain. To entries ka ek kram tabhi **sambhav** hai jab box ka cash kabhi **0 se neeche** na jaaye: har entry ke baad, `c` plus ab tak ki entries kam se kam 0 ho. Theek 0 chalta hai.

Pooja sirf amounts dekhti hai. Do kram **same** hain agar wo amounts ki same list dete hain. Entries `5, 5, -3` ke saath, pehla 5 pehle rakho ya doosra 5 pehle, list same `5 5 -3` banti hai.

**Print karo ki amounts ki kitni alag lists sambhav hain.** Agar kam se kam ek sambhav hai, to agli line par dictionary order me **pehli** sambhav list print karo: do lists ko unke pehle alag amount se compare karo, numbers ki tarah, to `-3` `5` se pehle aata hai.

Agar koi kram sambhav nahi hai, to sirf `0` print karo.

Ek function `countOrders(a, c)` likho (Python aur C me: `count_orders`) jo ginti lautaaye aur pehli sambhav list rakhe.

Zyada se zyada 16 entries hain, aur amounts bahut repeat hote hain: statement vaada karta hai ki box wale niyam ko jaanchne se pehle, entries ko kul milakar zyada se zyada `2 · 10^5` alag amount-lists me likha ja sakta hai.
