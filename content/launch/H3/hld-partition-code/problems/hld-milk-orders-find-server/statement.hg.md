**Ek class `Ring` likho jo positions ke ek circle par dairy ke milk order ka server dhoondhe, aur bataye ki har server ke paas circle ka kitna hissa hai.**

Circle me positions `0` se `size - 1` tak hain; `size - 1` ke baad phir `0` aata hai. Program me function `spot(text, size)` pehle se hai, jo kisi text ki position deta hai; use hi call karo, Python ka `hash()` kabhi nahi. Wo `h = 0` se shuru karta hai, aur har character `c` ke liye, left se right, `h = (h + ord(c)) ** 3 % size` karta hai.

Server circle par kai points par khada hota hai; taaqatwar machine ko zyada points milte hain. 3 points wala server `kamal` in texts ki positions par khada hai: `1#kamal`, `2#kamal` aur `3#kamal`.

**Position kiski hai:** usi position se aage badho, bade numbers ki taraf aur `size - 1` ke baad `0` par, jab tak koi point na mile. Us point ka server hi owner hai. Theek usi position par pada point bhi gina jaata hai, bina koi kadam chale. Jab alag servers ke points ek hi position par hon, to alphabetical order me jis server ka naam pehle hai wahi uska owner hai, aur wahan ke baaki points ginti me nahi aate.

Program `Ring(size, servers)` banata hai, jahan `servers` tuples `(name, points)` ki list hai, aur ye call karta hai:

- `owner(key)`: us server ka naam lautao jo position `spot(key, size)` ka owner hai.
- `share(name)`: lautao ki `size` positions me se kitni is server ki hain. Ye 0 bhi ho sakta hai.

**Java, C++ aur JavaScript me.**

- Java aur C++: `servers` `Server` ki list hai, har ek me `name` aur uske `points`.
- JavaScript: `servers` ek array hai, jiska har item array `[name, points]` hai.
- `ord(c)` character ka code hai: Java aur C++ me khud `char` number ki tarah, JavaScript me `c.charCodeAt(0)`.
