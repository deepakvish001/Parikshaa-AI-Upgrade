**Ek class `Weighted` likho jo gas cylinder agency ki bookings alag alag taakat ke servers me neeche ke niyam se baante.**

Weight 3 ke server ko weight 1 ke server ki har 1 booking par 3 bookings milni hain, par jahan ho sake beech me doosre server aayein. Program ek `Weighted(servers)` banata hai; `servers` pairs `(name, weight)` ki list hai. Servers ka kram kabhi nahi badalta.

Har server ka ek **score** hai, shuru me 0. `pick()` har booking par call hota hai aur ye karta hai:

1. Har server ke score me uska apna weight jodo.
2. Sabse bade score wala server chuno. Barabari ho to jo list me pehle hai use chuno.
3. Chune hue server ke score me se **saare weights ka sum** ghatao. Baaki scores waise hi rehte hain.
4. Chune hue server ka naam lautao.

`change(name, weight)` ek server ko naya weight deta hai, aur phir **saare** servers ke score 0 kar deta hai, tab bhi jab naya weight purane ke barabar ho. Naam hamesha list me se hota hai.

Weight 0 ho sakta hai: aise server ko koi booking nahi milti jab tak uska weight na badle. Saare weights 0 hon to `pick()` `None` lautata hai aur kuch nahi badalta.

**Java, C++ aur JavaScript me.**

- Java aur C++: `servers` `Server` ki list hai, Java me `server.name()` aur `server.weight()`, C++ me `server.name` aur `server.weight`.
- JavaScript: `servers` ek array hai, jiska har item pair `[name, weight]` hai.
- `None` ki jagah `pick` Java aur JavaScript me `null` lautata hai, C++ me `nullopt`.
