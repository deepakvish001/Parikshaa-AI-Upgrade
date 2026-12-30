**Ek class `LeastBusy` likho jo coaching centre ke har student ko us video server par bheje jis par us samay sabse kam students dekh rahe hain.**

Lessons ki lambai bahut alag hai, isliye barabar baari se load barabar nahi hota. Program ek `LeastBusy(names, limit)` banata hai: `names` servers ki list hai, aur ek server par ek samay me zyada se zyada `limit` students ho sakte hain.

Wo ek method call karta hai, `start(now, minutes)`: minute `now` par ek student `minutes` minutes ka lesson dekhna chahta hai.

- Us server ka naam lautao jis par us samay **sabse kam** students hain. Barabari ho to jo `names` me pehle hai use chuno.
- Student us server par `now` se `now + minutes` tak rehta hai. **Minute `now + minutes` par jagah khaali ho chuki hoti hai.**
- Jab har server par `limit` students hon, `None` lautao. Ye student chala jaata hai, kabhi gina nahi jaata aur apne aap dobara koshish nahi karta.

Lesson kab khatam hua, ye koi nahi batata: diye hue samay se tumhe khud nikalna hai. `now` kabhi peeche nahi jaata, par kai calls me same reh sakta hai; aisi calls usi kram me chalti hain jisme wo aati hain. Do calls ke beech kai lessons khatam ho sakte hain.

**Java, C++ aur JavaScript me.**

- Java aur JavaScript: har server bhara ho to `start` `null` lautata hai.
- C++: `start` ek `optional<string>` lautata hai, har server bhara ho to `nullopt`.
