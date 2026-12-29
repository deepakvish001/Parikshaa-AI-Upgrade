**`Kitchen` class ko dobara likho, taaki wo screen ke jawab ka istemal kare.** Starter mein chalta hua code hai. Kitchen har message apne event bus par daalti hai, jisme topics, queue aur listeners hain. Listener ek hi hai, screen, aur doosra kabhi nahi hoga. Bus screen ka jawab phenk deta hai.

`Screen` interface diya hua hai: `show(text)` ek message dikhata hai aur true return karta hai jab waiter ne use dekh liya ho.

- `Kitchen(screen)`: ye kitchen apne messages is screen ko bhejti hai.
- `order(dish)`: naya order. Orders ko number 1, 2, 3 aur aage milte hain. `new N dish` dikhata hai aur number `N` return karta hai.
- `ready(number)`: dish ban gayi. `ready N dish` dikhata hai. **Naya:** screen true kahe to order band hota hai aur word `served` hai. False kahe to order khula rehta hai aur word `waiting` hai; `ready` dobara call ho sakta hai aur message phir dikhata hai.
- `cancel(number)`: `cancel N dish` dikhata hai, screen kuch bhi kahe order band karta hai, aur `cancelled` return karta hai.
- `openOrders()`: khule orders ke number, sabse chhota pehle.

Is number ka koi khula order na ho to `ready` aur `cancel` `none` return karte hain aur kuch nahi dikhate.

Jab `ready` ya `cancel` aakhri khula order band kare, to uske apne message ke baad ek aur message aata hai: `all clear`. `all clear` aur `new` ka jawab istemal nahi hota.

Har message method ke return se pehle screen par hona chahiye, yahan diye kram mein. Program ke paas kai kitchen hain, har ek ki apni screen, aur wo har message ko `show` ke waqt hi likh leta hai.

Python mein aakhri method ka naam `open_orders` hai.
