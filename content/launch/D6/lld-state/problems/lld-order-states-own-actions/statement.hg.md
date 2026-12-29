**`PlacedState` class, uske baad aane wale states, aur `Order` class likho**, taaki har state apne actions aur messages khud jaane.

`OrderState` interface diya hua hai:

- `name()`: state ka naam.
- `actions()`: jo actions wo allow karta hai unki list, alphabetical order mein.
- `perform(action, order)`: apna ek allowed action karta hai aur message return karta hai. State badalne ke liye wo `order.moveTo(state)` call karta hai.

`Order(amount, start)` state object `start` se shuru hota hai:

- `amount()` daam return karta hai; `state()` state object return karta hai.
- `moveTo(state)` kisi bhi state mein isi object ko jagah par rakhta hai.
- `actions()` abhi ke state ke actions return karta hai.
- `act(action)`: abhi ka state action allow kare to use karta hai aur message return karta hai. Warna kuch nahi badalta aur `cannot ACTION while NAME` return hota hai, jaise `cannot ship while placed`.
- `history()` ab tak ke saare states ke naam return karta hai, sabse purana pehle: shuru wala, phir har `moveTo` ke liye ek.

Ye states hain, unke allowed actions aur messages, jahan `A` amount hai:

- `placed`: `pay` paid mein le jaata hai, `paid A`. `cancel` cancelled mein, `cancelled, nothing to pay back`.
- `paid`: `ship` shipped mein le jaata hai, `on the way`. `cancel` cancelled mein, `cancelled, A paid back`.
- `shipped`: `deliver` delivered mein le jaata hai, `delivered`. `miss` (ghar par koi nahi tha) pehli do baar usi state object mein rehta hai, `nobody home, try 1` aur `nobody home, try 2`; teesri baar cancelled mein, `sent back, A paid back`.
- `delivered`: `return` returned mein le jaata hai, `returned, A paid back`.
- `cancelled` aur `returned` kuch allow nahi karte.

Tumhare states mein se program khud sirf `PlacedState()` banata hai. Uske paas apne states bhi hain: order kisi ek mein shuru ho sakta hai, aur `moveTo` kabhi bhi ek rakh sakta hai. `actions()` aur `history()` se mili har list ko program khaali kar deta hai; order ko iska pata nahi chalna chahiye.

Python mein method ka naam `move_to` hai.
