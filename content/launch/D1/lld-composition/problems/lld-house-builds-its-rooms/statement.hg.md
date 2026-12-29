**`House` class likho**, jo apne kamre khud banati hai aur apne saath unhe gira bhi deti hai.

`Room` class di hui hai. `new Room(name, length, width)` ek khada kamra hai. `name` khula field hai, `area()` uska farsh hai, `widen(metres)` use chauda karta hai, `pullDown()` use hamesha ke liye gira deta hai, aur `isStanding()` batata hai ki wo abhi khada hai ya nahi.

`House()` bina kamre ke shuru hota hai aur uske paanch methods hain:

- `addRoom(name, length, width)`: ghar ek naya `Room` banata hai aur apne paas rakhta hai. True return karta hai. Agar is ghar mein us naam ka kamra pehle se hai, to kuch nahi badalta aur false return hota hai.
- `room(name)`: us naam ka ghar ka apna `Room` object return karta hai, ya null (`None`, `nullptr`) jab aisa kamra nahi hai.
- `area()`: **is waqt** ke saare kamron ke area ka jod. Bina kamre wale ghar ka area `0` hai.
- `removeRoom(name)`: us kamre ko girata hai aur bhool jaata hai. True return karta hai, ya false jab aisa kamra nahi hai.
- `pullDown()`: har kamra girata hai aur sabko bhool jaata hai. Ghar ab khaali hai, aur kamre phir se jode ja sakte hain.

Bhoola hua naam phir se khaali hai: use jodne par **naya** kamra banta hai, aur purana gira hi rehta hai.

Program ke paas do ghar hain, `a` aur `b`, aur ek mehmaan. Mehmaan us `Room` ko pakde rakhta hai jo `room(name)` ne diya tha, aur baad mein dekhta hai ki wo khada hai ya nahi.

Python mein methods ke naam `add_room`, `remove_room`, `pull_down` aur `is_standing` hain.
