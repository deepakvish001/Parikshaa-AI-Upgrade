**`BaseDrink`, `WithExtra` aur `CoffeeMachine` classes likho**: ek machine jo recipes se drinks banati hai aur batati hai ki kaun sa tank kam ho gaya.

Do interfaces diye hue hain:

- `Drink`: `name()`, aur `needs()`, ingredient se ek cup ki amount ka map. **`needs()` ki har call apna alag map return karti hai**, jise call karne wala badal sakta hai.
- `Watcher`: `low(ingredient, left)` ko machine call karti hai.

Tumhare drinks:

- `BaseDrink(name, needs)`: seedhi recipe. Dene wala baad mein apna map badal sakta hai; drink waisa hi rehta hai.
- `WithExtra(drink, ingredient, amount)`: koi bhi drink jisme ek ingredient `amount` zyada ho; wo naya bhi ho sakta hai. Iska naam hai drink ka naam, `-` aur ingredient, jaise `latte-sugar`. Pehla drink nahi badalta.

`CoffeeMachine(capacity, lowLevel, watcher)` mein har ingredient ka ek tank hai. Har tank mein zyada se zyada `capacity` aata hai aur shuru mein wo khaali hai.

- `addDrink(drink)`: use menu par rakhta hai. Usi naam ka naya drink purane ki jagah leta hai.
- `menu()`: naam, jis kram mein wo pehli baar aaye.
- `refill(ingredient, amount)`: tank ko jitna ho sake bharta hai aur batata hai kitna andar gaya.
- `left(ingredient)`: tank mein kitna hai.
- `missing(name)`: wo ingredients jo ek cup ke liye kaafi nahi hain, alphabetical order mein. Anjaan drink ke liye khaali.
- `cups(name)`: bina refill ke ek ke baad ek kitne cup ban sakte hain; anjaan drink ke liye `0`.
- `make(name)`: `unknown` return karta hai, ya `short` jab kuch kam ho (tab **kuch bhi** nahi liya jaata), ya `ok`.

Cup ke baad machine har us ingredient ke liye `low` call karti hai jiska tank cup se pehle `lowLevel` ya zyada par tha aur ab usse neeche hai, alphabetical order mein. Watcher call ke dauraan machine se sawaal pooch sakta hai, aur **saare tanks ko tab tak cup ke baad ka bacha hua dikhana hai**.

Program ke paas apni ek drink class hai, `DoubleDrink`, jo doosre drink se mila map badal deti hai.

Python mein naam `add_drink` aur `low_level` hain.
