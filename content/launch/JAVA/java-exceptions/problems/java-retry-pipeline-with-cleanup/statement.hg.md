Film ka ek scene `s` steps mein shoot hota hai, `1` se `s` numbered, ek ke baad ek. Step ki har koshish ek **take** hai. Ek step zyada se zyada `limit` baar try ho sakta hai.

Har step ki ek script hai, ek word. Uska `j`-wan letter batata hai take `j` mein kya hota hai. Word khatam hone ke baad har take `o` hai.

| letter | take ka kaam | camera band karna |
|---|---|---|
| `o` | success | theek |
| `g` | `Glitch("glitch")` throw | theek |
| `j` | success | `Jam("jam")` throw |
| `b` | `Glitch("glitch")` throw | `Jam("jam")` throw |
| `x` | `Broken("broken")` throw | theek |

`Glitch` aur `Jam` temporary hain: take bachi ho to step dobara karo. `Broken` final hai: turant ruko. Take tabhi pass hoti hai jab kaam aur band karna dono success hon.

Jab koi step haar maan le, to poore hue steps undo hote hain, **sabse naya pehle**, aur scene fail hota hai.

**Ye likho:**

- checked exceptions `Glitch`, `Jam`, `Broken`, aur `SceneFailed(int step, int tries, Exception cause)` jiske fields `step` aur `tries` hain;
- class `Take implements AutoCloseable`. Step `i` ki take kholne par log mein `oi ` judta hai, band karne par `ci ` (jaise `o2 ` aur `c2 `);
- `static int shoot(String[] scripts, int limit, StringBuilder log) throws SceneFailed`: lagi takes ki ginti return karta hai. Har take try-with-resources se kholo. Throw karne se pehle har poore hue step `i` ke liye `ui ` jodo.

`SceneFailed` ke andar cause aakhri take ki exception hai. `main` likha hua hai.
