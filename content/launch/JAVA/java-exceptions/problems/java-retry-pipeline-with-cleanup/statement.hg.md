Scene shooter likho jo steps retry kare aur fail hone par poore hue steps undo kare. Steps `1` se `s` order mein; har try ek **take**, har step par zyada se zyada `limit`.

Har step ka ek script word hai; uska `j`-va letter take `j` hai, word khatam hone ke baad har take `o`.

| letter | take ka kaam | camera band karna |
|---|---|---|
| `o` | safal | theek |
| `g` | `Glitch("glitch")` throw | theek |
| `j` | safal | `Jam("jam")` throw |
| `b` | `Glitch("glitch")` throw | `Jam("jam")` throw |
| `x` | `Broken("broken")` throw | theek |

`Glitch` aur `Jam` temporary hain: take bacha ho to dobara. `Broken` final: turant ruko. Take tabhi pass jab kaam aur band karna dono safal. Step haar maane to poore hue steps **latest pehle** undo karo, scene fail.

- Checked `Glitch`, `Jam`, `Broken`, aur `SceneFailed(int step, int tries, Exception cause)`, public fields `step` aur `tries`.
- `Take implements AutoCloseable`: step `i` ka take khulne par log mein `oi `, band hone par `ci ` (jaise `o2 `, `c2 `).
- `static int shoot(String[] scripts, int limit, StringBuilder log) throws SceneFailed`: lage takes lautaao. Har take try-with-resources se kholo. Throw se pehle har poore step `i` ka `ui ` jodo. Cause aakhri take ki exception.

`main` likha hua hai.
