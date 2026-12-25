Ek post office mein letters ki `k` trays hain. Postman **baari baari har tray se ek letter** uthata hai, pehli tray pehle, round ke baad round. Jo tray khatam ho gayi wo skip hoti hai. Isse saare letters ka ek lamba order banta hai.

Supervisor ko is order ka ek hissa chahiye. **`round_page(trays, skip, take)` likho.** Ye ek list return karta hai: order ke pehle `skip` letters chhodo, phir agle `take` letters do. Agar kam bache hain, to jo bache hain wahi do.

`trays` iterators ki list hai, har tray ka ek. Har iterator apne letter codes ek hi baar deta hai, upar se. Code ek poora number hai aur **`0` bhi ho sakta hai**. Tray khaali bhi ho sakti hai.

Function ke aas paas ka program input padhta hai aur list print karta hai.
